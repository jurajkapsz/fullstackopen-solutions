---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Parameterized Route Revisited

There is one slightly annoying issue with the app. The _Note_ component receives _all notes_ as props, even though it only displays the one whose _id_ matches the parameterized part of the URL:

```js
const Note = ({ notes, toggleImportance }) => {
  const id = useParams().id;
  const note = notes.find((n) => n.id === Number(id));
  // ...
};
```

Would it be possible to modify the application so that _Note_ receives only the note to be displayed as a prop:

```jsx
import { useParams, useNavigate } from "react-router-dom";

const Note = ({ note, id, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate();

  // ...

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

One way is to determine the _id_ of the note to be displayed within the component using React Router's [useMatch](https://reactrouter.com/en/main/hooks/use-match) hook function.

It is not possible to use the _useMatch_ hook in the same component that defines the routable part of the application. Let's move the _Router_ component outside of _App_:

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <Router>
    <App />
  </Router>,
);
```

Component _App_ becomes:

```jsx
import {
  // ...
  useMatch, // +
} from "react-router-dom";

const App = () => {
  // ...

  const match = useMatch("/notes/:id"); // +
  const note = match ? notes.find((note) => note.id === match.params.id) : null; // +

  return (
    <div>
      <div>
        <Link style={padding} to="/">
          home
        </Link>
        // ...
      </div>

      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              note={note} // +
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote}
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>

      <div>
        <em>Note app, Department of Computer Science 2026</em>
      </div>
    </div>
  );
};
```

Every time the _App_ component is rendered (which, in practice, happens whenever the URL in the browser's address bar changes) the following command is executed

```js
const match = useMatch("/notes/:id");
```

If the URL is in the form _/notes/:id_, i.e., corresponds to the URL of a single note, the variable _match_ is assigned an object that can be used to determine the parameterized part of the path, i.e., the note's _id_. This allows us to retrieve the note to be rendered:

```js
const note = match ? notes.find((note) => note.id === match.params.id) : null;
```

There is still a small bug in our application. If the browser is reloaded on a single note page, an error occurs:

![fullstack content](https://fullstackopen.com/static/586bb96506b433fa9e5a87ee666df2d7/5a190/u5.png)

The problem arises because the page is attempted to be rendered before the notes have been fetched from the backend. We can resolve this issue with conditional rendering:

```jsx
const Note = ({ note, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate();

  if (!note) {
    return null;
  } // +

  return (
    // ...
  );
};
```

The app has one more annoying feature: the login logic is still all on the page that lists the notes. However, we'll leave the functionality in this somewhat incomplete state for now.

The current code for the app is available in its entirety on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-11), in the _part5-11_ branch.
