---
source: https://fullstackopen.com/en/part4/user_administration
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Creating a new note

The code for creating a new note has to be updated so that the note is assigned to the user who created it.

Let's expand our current implementation in _controllers/notes.js_ so that the information about the user who created a note is sent in the _userId_ field of the request body:

```js
const notesRouter = require("express").Router();
const Note = require("../models/note");
const User = require("../models/user");
//...

notesRouter.post("/", async (request, response) => {
  const body = request.body;
  const user = await User.findById(body.userId);

  if (!user) {
    return response.status(400).json({ error: "userId missing or not valid" });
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

// ...
```

The database is first queried for a user using the _userId_ provided in the request. If the user is not found, the response is sent with a status code of 400 (_Bad Request_) and an error message: _"userId missing or not valid"_.

It's worth noting that the _user_ object also changes. The _id_ of the note is stored in the _notes_ field of the _user_ object:

```js
const user = await User.findById(body.userId);

// ...

user.notes = user.notes.concat(savedNote._id);
await user.save();
```

Let's try to create a new note

![Postman creating a new note](https://fullstackopen.com/static/a562436685978cc842c89a5d157a2938/5a190/10e.png)

The operation appears to work. Let's add one more note and then visit the route for fetching all users:

![api/users returns JSON with users and their array of notes](https://fullstackopen.com/static/c60c79686add78ebf57de1711c47fb47/5a190/11e.png)

We can see that the user has two notes.

Likewise, the ids of the users who created the notes can be seen when we visit the route for fetching all notes:

![api/notes shows ids of users in JSON](https://fullstackopen.com/static/6798064b6620269dd272d7ee515aa4a9/5a190/12e.png)

Due to the changes we made, the tests no longer pass, but we leave fixing the tests as an optional exercise. The changes we made have also not been accounted for in the frontend, so the note creation functionality no longer works. We will fix the frontend in part 5 of the course.
