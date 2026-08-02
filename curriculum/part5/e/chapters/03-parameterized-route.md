---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Parameterized route

Let's move the details of a single note to its own view, which can be accessed by clicking the note's name:

![fullstack content](https://fullstackopen.com/static/72e0e37474156b5d025228afd9ab9da1/5a190/u4.png)

The clickability of the name has been implemented in the _NoteList_ component as follows:

```jsx
import { Link } from "react-router-dom"; // +
const NoteList = ({ notes }) => {
  // ...

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />

      {!user && loginForm()}

      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"}
        </button>
      </div>
      <ul>
        {notesToShow.map((note) => (
          <li key={note.id}>
            <Link to={`/notes/${note.id}`}>{note.content}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
```

So [Link](https://reactrouter.com/api/components/Link) is in use again. For example, clicking the name of a note whose _id_ is 12345 causes the browser's URL to update to _notes/12345_.

The parameterized URL is defined in the routing within the _App_ component as follows:

```jsx
<Router>
  // ...
  <Routes>
    <Route
      path="/notes/:id"
      element={<Note notes={notes} toggleImportanceOf={toggleImportanceOf} />}
    />
    <Route path="/notes" element={<Notes notes={notes} />} />
    <Route
      path="/users"
      element={user ? <Users /> : <Navigate replace to="/login" />}
    />
    <Route path="/login" element={<Login onLogin={login} />} />
    <Route path="/" element={<Home />} />
  </Routes>
</Router>
```

The route that renders the view for a single note is defined in the "Express style" by marking the path parameter with the notation _:id_ as follows:

```jsx
<Route path="/notes/:id" element={<Note notes={notes} ... />} />
```

When the browser navigates to the unique URL of a note, e.g., _/notes/12345_, the _Note_ component is rendered, which we have now had to modify slightly:

```jsx
import { useParams } from "react-router-dom"; // +

const Note = ({ notes, toggleImportance }) => {
  const id = useParams().id; // +
  const note = notes.find((n) => n.id === id); // +

  const label = note.important ? "make not important" : "make important";

  return (
    <li className="note">
      <span>{note.content}</span>
      <button onClick={() => toggleImportance(id)}>{label}</button>
    </li>
  );
};

export default Note;
```

Unlike before, the _Note_ component now receives _all notes_ via the _notes_ prop, and it can access the unique part of the URL, specifically, the _id_ of the note to be displayed, using the React Router function [useParams](https://reactrouter.com/api/hooks/useParams).
