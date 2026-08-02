---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# About finding the elements

Let us assume that the form has two input fields

```jsx
const NoteForm = ({ createNote }) => {
  // ...

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
        />
        <input value={...} onChange={...} />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

Now the approach that our test uses to find the input field

```js
const input = screen.getByRole("textbox");
```

would cause an error:

![node error that shows two elements with textbox since we use getByRole](https://fullstackopen.com/static/549f96946e9c7de83f233a347cdef66a/5a190/40.png)

The error message suggests using _getAllByRole_. The test could be fixed as follows:

```js
const inputs = screen.getAllByRole("textbox");

await user.type(inputs[0], "testing a form...");
```

Method _getAllByRole_ now returns an array and the right input field is the first element of the array. However, this approach is a bit suspicious since it relies on the order of the input fields.

If a _label_ were defined for the input field, the input field could be located using it with the getByLabelText method. For example, if we added a label to the input field:

```jsx
// ...
<label>
  content
  <input value={newNote} onChange={(event) => setNewNote(event.target.value)} />
</label>
// ...
```

The test could locate the input field as follows:

```jsx
test("<NoteForm /> updates parent state and calls onSubmit", async () => {
  const user = userEvent.setup();
  const createNote = vi.fn();

  render(<NoteForm createNote={createNote} />);

  const input = screen.getByLabelText("content"); // +
  const sendButton = screen.getByText("save");

  await user.type(input, "testing a form...");
  await user.click(sendButton);

  expect(createNote.mock.calls).toHaveLength(1);
  expect(createNote.mock.calls[0][0].content).toBe("testing a form...");
});
```

Quite often input fields have a _placeholder_ text that hints user what kind of input is expected. Let us add a placeholder to our form:

```jsx
const NoteForm = ({ createNote }) => {
  // ...

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={event => setNewNote(event.target.value)}
          placeholder='write note content here' // +        />
        <input
          value={...}
          onChange={...}
        />
        <button type="submit">save</button>
      </form>
    </div>
  )
}
```

Now finding the right input field is easy with the method [getByPlaceholderText](https://testing-library.com/docs/queries/byplaceholdertext):

```jsx
test("<NoteForm /> updates parent state and calls onSubmit", async () => {
  const user = userEvent.setup();
  const createNote = vi.fn();

  render(<NoteForm createNote={createNote} />);

  const input = screen.getByPlaceholderText("write note content here"); // +
  const sendButton = screen.getByText("save");

  await user.type(input, "testing a form...");
  await user.click(sendButton);

  expect(createNote.mock.calls).toHaveLength(1);
  expect(createNote.mock.calls[0][0].content).toBe("testing a form...");
});
```

Sometimes, finding the correct element using the methods described above can be challenging. In such cases, an alternative is the method _querySelector_ of the _container_ object, which is returned by _render_, as was mentioned [earlier in this part](https://fullstackopen.com/en/part5/testing_react_apps#searching-for-content-in-a-component). Any CSS selector can be used with this method for searching elements in tests.

Consider eg. that we would define a unique _id_ to the input field:

```jsx
const NoteForm = ({ createNote }) => {
  // ...

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          id="note-input"
        />
        <input value={...} onChange={...} />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

The input element could now be found in the test as follows:

```jsx
const { container } = render(<NoteForm createNote={createNote} />);

const input = container.querySelector("#note-input");
```

However, we shall stick to the approach of using _getByPlaceholderText_ in the test.
