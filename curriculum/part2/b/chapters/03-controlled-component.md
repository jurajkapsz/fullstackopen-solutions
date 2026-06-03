---
source: https://fullstackopen.com/en/part2/forms
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Controlled component

There are many ways to accomplish this; the first method we will take a look at is through the use of so-called [controlled components](https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable).

Let's add a new piece of state called _newNote_ for storing the user-submitted input **and** let's set it as the _input_ element's _value_ attribute:

```javascript
const App = (props) => {
  const [notes, setNotes] = useState(props.notes);
  const [newNote, setNewNote] = useState("a new note..."); // +
  const addNote = (event) => {
    event.preventDefault();
    console.log("button clicked", event.target);
  };

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

The placeholder text stored as the initial value of the _newNote_ state appears in the _input_ element, but the input text can't be edited. The console displays a warning that gives us a clue as to what might be wrong:

![provided value to prop without onchange console error](https://fullstackopen.com/static/2905b1f4edfe786a70566fe4a7a3a0e9/5a190/7e.png)

Since we assigned a piece of the _App_ component's state as the _value_ attribute of the input element, the _App_ component now [controls](https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable) the behavior of the input element.

To enable editing of the input element, we have to register an _event handler_ that synchronizes the changes made to the input with the component's state:

```javascript
const App = (props) => {
  const [notes, setNotes] = useState(props.notes);
  const [newNote, setNewNote] = useState("a new note...");

  // ...

  const handleNoteChange = (event) => {
    console.log(event.target.value);
    setNewNote(event.target.value);
  }; // +

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ul>
      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={handleNoteChange} // +
        />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

We have now registered an event handler to the _onChange_ attribute of the form's _input_ element:

```javascript
<input value={newNote} onChange={handleNoteChange} />
```

The event handler is called every time _a change occurs in the input element_. The event handler function receives the event object as its _event_ parameter:

```javascript
const handleNoteChange = (event) => {
  console.log(event.target.value);
  setNewNote(event.target.value);
};
```

The _target_ property of the event object now corresponds to the controlled _input_ element, and _event.target.value_ refers to the input value of that element.

Note that we did not need to call the _event.preventDefault()_ method like we did in the _onSubmit_ event handler. This is because no default action occurs on an input change, unlike a form submission.

You can follow along in the console to see how the event handler is called:

![multiple console calls with typing text](https://fullstackopen.com/static/a8548b60018e45a30412b33bf4a76c62/5a190/8e.png)

You did remember to install [React devtools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi), right? Good. You can directly view how the state changes from the React Devtools tab:

![state changes in react devtools shows typing too](https://fullstackopen.com/static/befc5ce08f93dc38d3ebd4db5863a4dc/5a190/9ea.png)

Now the _App_ component's _newNote_ state reflects the current value of the input, which means that we can complete the _addNote_ function for creating new notes:

```javascript
const addNote = (event) => {
  event.preventDefault();
  const noteObject = {
    content: newNote,
    important: Math.random() < 0.5,
    id: String(notes.length + 1),
  };

  setNotes(notes.concat(noteObject));
  setNewNote("");
};
```

First, we create a new object for the note called _noteObject_ that will receive its content from the component's _newNote_ state. The unique identifier _id_ is generated based on the total number of notes. This method works for our application since notes are never deleted. With the help of the _Math.random()_ function, our note has a 50% chance of being marked as important.

The new note is added to the list of notes using the [concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat) array method, introduced in [part 1](https://fullstackopen.com/en/part1/java_script#arrays):

```javascript
setNotes(notes.concat(noteObject));
```

The method does not mutate the original _notes_ array, but rather creates _a new copy of the array with the new item added to the end_. This is important since we must [never mutate state directly](https://react.dev/learn/updating-objects-in-state#why-is-mutating-state-not-recommended-in-react) in React!

The event handler also resets the value of the controlled input element by calling the _setNewNote_ function of the _newNote_ state:

```javascript
setNewNote("");
```

You can find the code for our current application in its entirety in the _part2-2_ branch of [this GitHub repository](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-2).
