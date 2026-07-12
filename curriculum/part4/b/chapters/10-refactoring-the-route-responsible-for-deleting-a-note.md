---
source: https://fullstackopen.com/en/part4/testing_the_backend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Refactoring the route responsible for deleting a note

Let's also add a test for the route that handles deleting a note:

```js
test("a note can be deleted", async () => {
  const notesAtStart = await helper.notesInDb();
  const noteToDelete = notesAtStart[0];

  await api.delete(`/api/notes/${noteToDelete.id}`).expect(204);

  const notesAtEnd = await helper.notesInDb();

  const ids = notesAtEnd.map((n) => n.id);
  assert(!ids.includes(noteToDelete.id));

  assert.strictEqual(notesAtEnd.length, helper.initialNotes.length - 1);
});
```

The test is structured similarly to the one that checks viewing a single note. First, a single note is fetched from the database, then its deletion via the API is tested. Finally, it is verified that the note no longer exists in the database and that the total number of notes has decreased by one.

The tests still pass, so we can safely proceed with refactoring the route:

```js
notesRouter.delete("/:id", async (request, response) => {
  await Note.findByIdAndDelete(request.params.id);
  response.status(204).end();
});
```

You can find the code for our current application in its entirety in the `part4-4` branch of [this GitHub repository](https://github.com/fullstack-hy2020/part3-notes-backend/tree/part4-4).
