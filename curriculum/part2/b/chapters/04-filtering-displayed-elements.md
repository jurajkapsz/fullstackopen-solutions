---
source: https://fullstackopen.com/en/part2/forms
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Filtering Displayed Elements

Let's add some new functionality to our application that allows us to only view the important notes.

Let's add a piece of state to the _App_ component that keeps track of which notes should be displayed:

```javascript
const App = (props) => {
  const [notes, setNotes] = useState(props.notes);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true); // +
  // ...
};
```

Let's change the component so that it stores a list of all the notes to be displayed in the _notesToShow_ variable. The items on the list depend on the state of the component:

```javascript
import { useState } from "react";
import Note from "./components/Note";

const App = (props) => {
  const [notes, setNotes] = useState(props.notes);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);

  // ...

  const notesToShow = showAll // +
    ? notes // +
    : notes.filter((note) => note.important === true); // +
  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notesToShow.map(
          (
            note, // +
          ) => (
            <Note key={note.id} note={note} />
          ),
        )}
      </ul>
      // ...
    </div>
  );
};
```

The definition of the _notesToShow_ variable is rather compact:

```javascript
const notesToShow = showAll
  ? notes
  : notes.filter((note) => note.important === true);
```

The definition uses the [conditional](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator) operator also found in many other programming languages.

The operator functions as follows. If we have:

```javascript
const result = condition ? val1 : val2;
```

the _result_ variable will be set to the value of _val1_ if _condition_ is true. If _condition_ is false, the _result_ variable will be set to the value of*val2*.

If the value of _showAll_ is false, the _notesToShow_ variable will be assigned to a list that only contains notes that have the _important_ property set to true. Filtering is done with the help of the array [filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) method:

```javascript
notes.filter((note) => note.important === true);
```

The comparison operator is redundant, since the value of _note.important_ is either _true_ or _false_, which means that we can simply write:

```javascript
notes.filter((note) => note.important);
```

We showed the comparison operator first to emphasize an important detail: in JavaScript _val1 == val2_ does not always work as expected. When performing comparisons, it's therefore safer to exclusively use _val1 === val2_. You can read more about the topic [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness).

You can test out the filtering functionality by changing the initial value of the _showAll_ state.

Next, let's add functionality that enables users to toggle the _showAll_ state of the application from the user interface.

The relevant changes are shown below:

```javascript
import { useState } from "react";
import Note from "./components/Note";

const App = (props) => {
  const [notes, setNotes] = useState(props.notes);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);

  // ...

  return (
    <div>
      <h1>Notes</h1>
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"} // +
        </button>
      </div>
      <ul>
        {notesToShow.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ul>
      // ...
    </div>
  );
};
```

The displayed notes (all versus important) are controlled with a button. The event handler for the button is so simple that it has been defined directly in the attribute of the button element. The event handler switches the value of _showAll_ from true to false and vice versa:

```javascript
() => setShowAll(!showAll);
```

The text of the button depends on the value of the _showAll_ state:

```javascript
show {showAll ? 'important' : 'all'}
```

You can find the code for our current application in its entirety in the _part2-3_ branch of [this GitHub repository](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-3).
