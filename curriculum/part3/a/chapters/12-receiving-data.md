---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Receiving data

Next, let's make it possible to add new notes to the server. Adding a note happens by making an HTTP POST request to the address [http://localhost:3001/api/notes](http://localhost:3001/api/notes), and by sending all the information for the new note in the request [body](https://www.rfc-editor.org/rfc/rfc9112#name-message-body) in JSON format.

To access the data easily, we need the help of the Express [json-parser](https://expressjs.com/en/api.html) that we can use with the command _app.use(express.json())_.

Let's activate the json-parser and implement an initial handler for dealing with the HTTP POST requests:

```js
const express = require("express");
const app = express();

app.use(express.json()); // +
//...

app.post("/api/notes", (request, response) => {
  const note = request.body;
  console.log(note);
  response.json(note);
}); // +
```

The event handler function can access the data from the _body_ property of the _request_ object.

Without the json-parser, the _body_ property would be undefined. The json-parser takes the JSON data of a request, transforms it into a JavaScript object and then attaches it to the _body_ property of the _request_ object before the route handler is called.

For the time being, the application does not do anything with the received data besides printing it to the console and sending it back in the response.

Before we implement the rest of the application logic, let's verify with Postman that the data is in fact received by the server. In addition to defining the URL and request type in Postman, we also have to define the data sent in the _body_:

![postman post on api/notes with post content](https://fullstackopen.com/static/6163d953fe51415f5c5d82c801adf219/5a190/14new.png)

The application prints the data that we sent in the request to the console:

![terminal printing content provided in postman](https://fullstackopen.com/static/48432ffdbffeb4940bf8ac6d4aa484bb/2e195/15c.png)

**NOTE:** When programming the backend, _keep the console running the application visible at all times_. The development server will restart if changes are made to the code, so by monitoring the console, you will immediately notice if there is an error in the application's code:

![console error about SyntaxError](https://fullstackopen.com/static/a2d51f48f471d3768fec23f4bd908b81/5a190/16_25.png)

Similarly, it is useful to check the console to make sure that the backend behaves as we expect it to in different situations, like when we send data with an HTTP POST request. Naturally, it's a good idea to add lots of _console.log_ commands to the code while the application is still being developed.

A potential cause for issues is an incorrectly set _Content-Type_ header in requests. This can happen with Postman if the type of body is not defined correctly:

![postman having text as content-type](https://fullstackopen.com/static/b5a0cb0c86873d3779ab8950cde4fbe9/5a190/17new.png)

The _Content-Type_ header is set to _text/plain_:

![postman showing headers and content-type as text/plain](https://fullstackopen.com/static/c46ba517cdf244b7584d13385a73db10/5a190/18new.png)

The server appears to only receive an empty object:

![console output showing empty curly braces](https://fullstackopen.com/static/bdf0083323d03195df5f5dff3c89d933/5a190/19_25.png)

The server will not be able to parse the data correctly without the correct value in the header. It won't even try to guess the format of the data since there's a [massive amount](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of potential _Content-Types_.

If you are using VS Code, then you should install the REST client from the previous chapter _now, if you haven't already_. The POST request can be sent with the REST client like this:

![sample post request in vscode with JSON data](https://fullstackopen.com/static/f2b5195bb25610d68352f0753dc6a47a/5a190/20new.png)

We created a new _create_note.rest_ file for the request. The request is formatted according to the [instructions in the documentation](https://github.com/Huachao/vscode-restclient/blob/master/README.md#usage).

One benefit that the REST client has over Postman is that the requests are handily available at the root of the project repository, and they can be distributed to everyone in the development team. You can also add multiple requests in the same file using `###` separators:

```text
GET http://localhost:3001/api/notes/

###
POST http://localhost:3001/api/notes/ HTTP/1.1
content-type: application/json

{
    "name": "sample",
    "time": "Wed, 21 Oct 2015 18:27:50 GMT"
}
```

Postman also allows users to save requests, but the situation can get quite chaotic especially when you're working on multiple unrelated projects.

> **Important sidenote**
>
> Sometimes when you're debugging, you may want to find out what headers have been set in the HTTP request. One way of accomplishing this is through the [get](http://expressjs.com/en/4x/api.html#req.get) method of the _request_ object, that can be used for getting the value of a single header. The _request_ object also has the _headers_ property, that contains all of the headers of a specific request.
>
> Problems can occur with the VS REST client if you accidentally add an empty line between the top row and the row specifying the HTTP headers. In this situation, the REST client interprets this to mean that all headers are left empty, which leads to the backend server not knowing that the data it has received is in the JSON format.
>
> You will be able to spot this missing _Content-Type_ header if at some point in your code you print all of the request headers with the _console.log(request.headers)_ command.

Let's return to the application. Once we know that the application receives data correctly, it's time to finalize the handling of the request:

```js
app.post("/api/notes", (request, response) => {
  const maxId =
    notes.length > 0 ? Math.max(...notes.map((n) => Number(n.id))) : 0;

  const note = request.body;
  note.id = String(maxId + 1);

  notes = notes.concat(note);

  response.json(note);
});
```

We need a unique id for the note. First, we find out the largest id number in the current list and assign it to the _maxId_ variable. The id of the new note is then defined as _maxId + 1_ as a string. This method is not recommended, but we will live with it for now as we will replace it soon enough.

The current version still has the problem that the HTTP POST request can be used to add objects with arbitrary properties. Let's improve the application by defining that the _content_ property may not be empty. The _important_ property will be given a default value of false. All other properties are discarded:

```js
const generateId = () => {
  const maxId =
    notes.length > 0 ? Math.max(...notes.map((n) => Number(n.id))) : 0;
  return String(maxId + 1);
};

app.post("/api/notes", (request, response) => {
  const body = request.body;

  if (!body.content) {
    return response.status(400).json({
      error: "content missing",
    });
  }

  const note = {
    content: body.content,
    important: body.important || false,
    id: generateId(),
  };

  notes = notes.concat(note);

  response.json(note);
});
```

The logic for generating the new id number for notes has been extracted into a separate _generateId_ function.

If the received data is missing a value for the _content_ property, the server will respond to the request with the status code [400 bad request](https://www.rfc-editor.org/rfc/rfc9110.html#name-400-bad-request):

```js
if (!body.content) {
  return response.status(400).json({
    error: "content missing",
  });
}
```

Notice that calling return is crucial because otherwise the code will execute to the very end and the malformed note gets saved to the application.

If the content property has a value, the note will be based on the received data. If the _important_ property is missing, we will default the value to _false_. The default value is currently generated in a rather odd-looking way:

```js
important: body.important || false,
```

If the data saved in the _body_ variable has the _important_ property and its value is [truthy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy), the expression will evaluate to that value. If the property does not exist, its value will be _undefined_, which is [falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy), and the expression will therefore evaluate to false, which is defined on the right-hand side of the vertical lines.

> To be exact, when the _important_ property is _false_, then the _body.important || false_ expression will in fact return the _false_ from the right-hand side. If the property has any truthy value, that value itself will be returned.

You can find the code for our current application in its entirety in the _part3-1_ branch of [this GitHub repository](https://github.com/fullstack-hy2020/part3-notes-backend/tree/part3-1).

![GitHub screenshot of branch 3-1](https://fullstackopen.com/static/9b6ccc6beb80d632e0c9c12d2436c9b4/5a190/21.png)

If you clone the project, run the _npm install_ command before starting the application with _npm start_ or _npm run dev_.

One more thing before we move on to the exercises. The function for generating IDs looks currently like this:

```js
const generateId = () => {
  const maxId =
    notes.length > 0 ? Math.max(...notes.map((n) => Number(n.id))) : 0;
  return String(maxId + 1);
};
```

The function body contains a row that looks a bit intriguing:

```js
Math.max(...notes.map((n) => Number(n.id)));
```

What exactly is happening in that line of code? _notes.map(n => Number(n.id))_ creates a new array that contains all the ids of the notes in number form. [Math.max](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max) returns the maximum value of the numbers that are passed to it. However, _notes.map(n => Number(n.id))_ is an _array_ so it can't directly be given as a parameter to _Math.max_. The array can be transformed into individual numbers by using the "three dot" [spread](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) syntax _..._.
