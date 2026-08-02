---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# useNavigate

The backend already supports deleting notes. To implement this, let's add a button to the individual note page in the app:

![fullstack content](https://fullstackopen.com/static/586bb96506b433fa9e5a87ee666df2d7/5a190/u5.png)

Let's add a handler to the _App_ component that performs the deletion, and pass it to the _Note_ component:

```jsx
const App = () => {
  const deleteNote = (id) => {
    noteService.remove(id).then(() => {
      setNotes(notes.filter((n) => n.id !== id));
    });
  }; // +

  return (
    // ...
    <Router>
      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              notes={notes}
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote} // +
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
};
```

Component _Note_ changes as follows:

```jsx
import { useParams, useNavigate } from "react-router-dom";

const Note = ({ notes, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate(); // +
  const note = notes.find((n) => n.id === id);

  const label = note.important ? "make not important" : "make important";

  const handleDelete = () => {
    if (window.confirm(`Delete note "${note.content}"?`)) {
      deleteNote(id);
      navigate("/notes");
    }
  }; // +

  return (
    <li className="note">
      <span>{note.content}</span>
      <button onClick={() => toggleImportanceOf(id)}>{label}</button>
      <button onClick={handleDelete}>delete</button>
    </li>
  );
};

export default Note;
```

When a note is deleted, the user is navigated back to the page listing all notes. This is done by calling the function returned by React Router's [useNavigate](https://reactrouter.com/api/components/Navigate) with the desired URL: _navigate('/notes')_.

Functions [useParams](https://reactrouter.com/api/hooks/useParams) and [useNavigate](https://reactrouter.com/api/components/Navigate) from the React Router library, are both hook functions, just like, for example, the useState and useEffect we've used many times. As we recall from Part 1, there are certain [rules](https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps#rules-of-hooks) associated with using hook functions.

Let's also modify the _NoteForm_ component so that after adding a new note, the user is navigated to the page containing all notes:

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // +

const NoteForm = ({ createNote }) => {
  const [newNote, setNewNote] = useState("");
  const navigate = useNavigate(); // +

  const addNote = (event) => {
    event.preventDefault();
    createNote({
      content: newNote,
      important: true,
    });

    navigate("/notes"); // +
    setNewNote("");
  };

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          placeholder="write note content here"
        />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```
