---
source: https://fullstackopen.com/en/part2/adding_styles_to_react_app
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Improved error message

We previously implemented the error message that was displayed when the user tried to toggle the importance of a deleted note with the _alert_ method. Let's implement the error message as its own React component in the file _src/components/Notification.jsx_.

The component is quite simple:

```js
const Notification = ({ message }) => {
  if (message === null) {
    return null;
  }

  return <div className="error">{message}</div>;
};

export default Notification;
```

If the value of the _message_ prop is _null_, then nothing is rendered to the screen, and in other cases, the message gets rendered inside of a div element.

Let's add a new piece of state called _errorMessage_ to the _App_ component. Let's initialize it with some error message so that we can immediately test our component:

```js
import { useState, useEffect } from "react";
import Note from "./components/Note";
import noteService from "./services/notes";
import Notification from "./Notification"; // +

const App = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);
  const [errorMessage, setErrorMessage] = useState("some error happened..."); // +
  // ...

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />{" "}
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"}
        </button>
      </div>
      // ...
    </div>
  );
};
```

Then let's add a style rule that suits an error message:

```css
.error {
  color: red;
  background: lightgrey;
  font-size: 20px;
  border-style: solid;
  border-radius: 5px;
  padding: 10px;
  margin-bottom: 10px;
}
```

Now we are ready to add the logic for displaying the error message. Let's change the _toggleImportanceOf_ function in the following way:

```js
const toggleImportanceOf = (id) => {
  const note = notes.find((n) => n.id === id);
  const changedNote = { ...note, important: !note.important };

  noteService
    .update(id, changedNote)
    .then((returnedNote) => {
      setNotes(notes.map((note) => (note.id !== id ? note : returnedNote)));
    })
    .catch((error) => {
      setErrorMessage(`Note '${note.content}' was already removed from server`);
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
      setNotes(notes.filter((n) => n.id !== id));
    });
};
```

When the error occurs we add a descriptive error message to the _errorMessage_ state. At the same time, we start a timer, that will set the _errorMessage_ state to _null_ after five seconds.

The result looks like this:

![error removed from server screenshot from app](https://fullstackopen.com/static/dc474c748d9027b4fbc26a92c867ee99/5a190/26e.png)

The code for the current state of our application can be found in the _part2-7_ branch on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-7).
