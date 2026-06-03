---
source: https://fullstackopen.com/en/part2/forms
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Saving the notes in the component state

To get our page to update when new notes are added it's best to store the notes in the _App_ component's state. Let's import the [useState](https://react.dev/reference/react/useState) function and use it to define a piece of state that gets initialized with the initial notes array passed in the props.

```javascript
import { useState } from "react"; // +
import Note from "./components/Note";

const App = (props) => {
  const [notes, setNotes] = useState(props.notes); // *

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ul>
    </div>
  );
};

export default App;
```

The component uses the _useState_ function to initialize the piece of state stored in _notes_ with the array of notes passed in the props:

```javascript
const App = (props) => {
  const [notes, setNotes] = useState(props.notes);

  // ...
};
```

We can also use React Developer Tools to see that this really happens:

![browser showing dev react tools window](https://fullstackopen.com/static/f6f9f2e421d47bc42e08c761897c64d9/5a190/30.png)

If we wanted to start with an empty list of notes, we would set the initial value as an empty array, and since the props would not be used, we could omit the _props_ parameter from the function definition:

```javascript
const App = () => {
  const [notes, setNotes] = useState([]);

  // ...
};
```

Let's stick with the initial value passed in the props for the time being.

Next, let's add an HTML [form](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms) to the component that will be used for adding new notes.

```javascript
const App = (props) => {
  const [notes, setNotes] = useState(props.notes);

  const addNote = (event) => {
    event.preventDefault();
    console.log("button clicked", event.target);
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
        <input />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

We have added the _addNote_ function as an event handler to the form element that will be called when the form is submitted, by clicking the submit button.

We use the method discussed in [part 1](https://fullstackopen.com/en/part1/component_state_event_handlers#event-handling) for defining our event handler:

```javascript
const addNote = (event) => {
  event.preventDefault();
  console.log("button clicked", event.target);
};
```

The _event_ parameter is the [event](https://react.dev/learn/responding-to-events) that triggers the call to the event handler function:

The event handler immediately calls the _event.preventDefault()_ method, which prevents the default action of submitting a form. The default action would, [among other things](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event), cause the page to reload.

The target of the event stored in _event.target_ is logged to the console:

![button clicked with form object console](https://fullstackopen.com/static/74fb6fa76af47ec0301ec15163cf74e8/5a190/6e.png)

The target in this case is the form that we have defined in our component.

How do we access the data contained in the form's _input_ element?
