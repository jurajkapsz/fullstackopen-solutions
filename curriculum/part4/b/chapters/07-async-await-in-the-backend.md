---
source: https://fullstackopen.com/en/part4/testing_the_backend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# async/await in the backend

Let's start to change the backend to async and await. Let's start with the route responsible for fetching all notes.

As all of the asynchronous operations are currently done inside of a function, it is enough to change the route handler functions into async functions. The route for fetching all notes

```js
notesRouter.get("/", (request, response) => {
  Note.find({}).then((notes) => {
    response.json(notes);
  });
});
```

gets changed to the following:

```js
notesRouter.get("/", async (request, response) => {
  const notes = await Note.find({});
  response.json(notes);
});
```

We can verify that our refactoring was successful by testing the endpoint through the browser and by running the tests that we wrote earlier.
