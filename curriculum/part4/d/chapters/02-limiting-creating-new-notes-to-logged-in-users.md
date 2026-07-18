---
source: https://fullstackopen.com/en/part4/token_authentication
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Limiting creating new notes to logged-in users

Let's change creating new notes so that it is only possible if the post request has a valid token attached. The note is then saved to the notes list of the user identified by the token.

There are several ways of sending the token from the browser to the server. We will use the [Authorization](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization) header. The header also tells which [authentication scheme](https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication#Authentication_schemes) is used. This can be necessary if the server offers multiple ways to authenticate. Identifying the scheme tells the server how the attached credentials should be interpreted.

The Bearer scheme is suitable for our needs.

In practice, this means that if the token is, for example, the string `eyJhbGciOiJIUzI1NiIsInR5c2VybmFtZSI6Im1sdXVra2FpIiwiaW`, the Authorization header will have the value:

```text
Bearer eyJhbGciOiJIUzI1NiIsInR5c2VybmFtZSI6Im1sdXVra2FpIiwiaW
```

Creating new notes will change like so (`controllers/notes.js`):

```js
const jwt = require("jsonwebtoken"); // +
// ...
const getTokenFrom = (request) => {
  const authorization = request.get("authorization");

  if (authorization && authorization.startsWith("Bearer ")) {
    return authorization.replace("Bearer ", "");
  }

  return null;
}; // +

notesRouter.post("/", async (request, response) => {
  const body = request.body;
  const decodedToken = jwt.verify(getTokenFrom(request), process.env.SECRET); // +

  if (!decodedToken.id) {
    return response.status(401).json({ error: "token invalid" });
  } // +

  const user = await User.findById(decodedToken.id); // +

  if (!user) {
    return response.status(400).json({ error: "UserId missing or not valid" });
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
    user: user._id,
  });

  const savedNote = await note.save();
  user.notes = user.notes.concat(savedNote._id);
  await user.save();

  response.status(201).json(savedNote);
});
```

The helper function `getTokenFrom` isolates the token from the authorization header. The validity of the token is checked with `jwt.verify`. The method also decodes the token, or returns the Object which the token was based on.

```js
const decodedToken = jwt.verify(token, process.env.SECRET);
```

If the token is missing or it is invalid, the exception `JsonWebTokenError` is raised. We need to extend the error handling middleware to take care of this particular case:

```js
const errorHandler = (error, request, response, next) => {
  if (error.name === "CastError") {
    return response.status(400).send({ error: "malformatted id" });
  } else if (error.name === "ValidationError") {
    return response.status(400).json({ error: error.message });
  } else if (
    error.name === "MongoServerError" &&
    error.message.includes("E11000 duplicate key error")
  ) {
    return response
      .status(400)
      .json({ error: "expected `username` to be unique" });
  } else if (error.name === "JsonWebTokenError") {
    return response.status(401).json({ error: "token invalid" });
  } // +

  next(error);
};
```

The object decoded from the token contains the `username` and `id` fields, which tell the server who made the request.

If the object decoded from the token does not contain the user's identity (`decodedToken.id` is undefined), error status code [401 unauthorized](https://www.rfc-editor.org/rfc/rfc9110.html#name-401-unauthorized) is returned and the reason for the failure is explained in the response body.

```js
if (!decodedToken.id) {
  return response.status(401).json({
    error: "token invalid",
  });
}
```

When the identity of the maker of the request is resolved, the execution continues as before.

A new note can now be created using Postman if the authorization header is given the correct value, the string `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ`, where the second value is the token returned by the login operation.

Using Postman this looks as follows:

![postman adding bearer token](https://fullstackopen.com/static/cda2d24404da6db8b2ff17ee522e5f4e/5a190/20new.png)

and with Visual Studio Code REST client

![vscode adding bearer token example](https://fullstackopen.com/static/9bfbed9aace2b65be18a5699c7150a16/5a190/21new.png)

Current application code can be found on GitHub, branch `part4-9`.

If the application has multiple interfaces requiring identification, JWT's validation should be separated into its own middleware. An existing library like `express-jwt` could also be used.
