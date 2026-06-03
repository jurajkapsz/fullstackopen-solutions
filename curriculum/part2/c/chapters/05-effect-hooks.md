---
source: https://fullstackopen.com/en/part2/getting_data_from_server
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Effect-hooks

We have already used [state hooks](https://react.dev/learn/state-a-components-memory) that were introduced along with React version [16.8.0](https://www.npmjs.com/package/react/v/16.8.0), which provide state to React components defined as functions - the so-called _functional components_. Version 16.8.0 also introduces [effect hooks](https://react.dev/reference/react/hooks#effect-hooks) as a new feature. As per the official docs:

> _Effects let a component connect to and synchronize with external systems. This includes dealing with network, browser DOM, animations, widgets written using a different UI library, and other non-React code._

As such, effect hooks are precisely the right tool to use when fetching data from a server.

Let's remove the fetching of data from _main.jsx_. Since we're going to be retrieving the notes from the server, there is no longer a need to pass data as props to the _App_ component. So _main.jsx_ can be simplified to:

```js
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

The _App_ component changes as follows:

```js
import { useState, useEffect } from "react"; // +
import axios from "axios"; // +
import Note from "./components/Note";

const App = () => {
  const [notes, setNotes] = useState([]); // +
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);

  useEffect(() => {
    console.log("effect");
    axios.get("http://localhost:3001/notes").then((response) => {
      console.log("promise fulfilled");
      setNotes(response.data);
    });
  }, []); // +
  // ...
};
```

We have also added a few helpful prints, which clarify the progression of the execution.

This is printed to the console:

```text
render 0 notes
effect
promise fulfilled
render 3 notes
```

First, the body of the function defining the component is executed and the component is rendered for the first time. At this point _render 0 notes_ is printed, meaning data hasn't been fetched from the server yet.

The following function, or effect in React parlance:

```js
() => {
  console.log("effect");
  axios.get("http://localhost:3001/notes").then((response) => {
    console.log("promise fulfilled");
    setNotes(response.data);
  });
};
```

is executed immediately after rendering. The execution of the function results in _effect_ being printed to the console, and the command _axios.get_ initiates the fetching of data from the server as well as registers the following function as an _event handler_ for the operation:

```js
response => {
  console.log('promise fulfilled')
  setNotes(response.data)
})
```

When data arrives from the server, the JavaScript runtime calls the function registered as the event handler, which prints _promise fulfilled_ to the console and stores the notes received from the server into the state using the function _setNotes(response.data)_.

As always, a call to a state-updating function triggers the re-rendering of the component. As a result, _render 3 notes_ is printed to the console, and the notes fetched from the server are rendered to the screen.

Finally, let's take a look at the definition of the effect hook as a whole:

```js
useEffect(() => {
  console.log("effect");
  axios.get("http://localhost:3001/notes").then((response) => {
    console.log("promise fulfilled");
    setNotes(response.data);
  });
}, []);
```

Let's rewrite the code a bit differently.

```js
const hook = () => {
  console.log("effect");
  axios.get("http://localhost:3001/notes").then((response) => {
    console.log("promise fulfilled");
    setNotes(response.data);
  });
};

useEffect(hook, []);
```

Now we can see more clearly that the function [useEffect](https://react.dev/reference/react/useEffect) takes _two parameters_. The first is a function, the _effect_ itself. According to the documentation:

> _By default, effects run after every completed render, but you can choose to fire it only when certain values have changed._

So by default, the effect is _always_ run after the component has been rendered. In our case, however, we only want to execute the effect along with the first render.

The second parameter of _useEffect_ is used to [specify how often the effect is run](https://react.dev/reference/react/useEffect#parameters). If the second parameter is an empty array _[]_, then the effect is only run along with the first render of the component.

There are many possible use cases for an effect hook other than fetching data from the server. However, this use is sufficient for us, for now.

Think back to the sequence of events we just discussed. Which parts of the code are run? In what order? How often? Understanding the order of events is critical!

Note that we could have also written the code for the effect function this way:

```js
useEffect(() => {
  console.log("effect");

  const eventHandler = (response) => {
    console.log("promise fulfilled");
    setNotes(response.data);
  };

  const promise = axios.get("http://localhost:3001/notes");
  promise.then(eventHandler);
}, []);
```

A reference to an event handler function is assigned to the variable _eventHandler_. The promise returned by the _get_ method of Axios is stored in the variable _promise_. The registration of the callback happens by giving the _eventHandler_ variable, referring to the event-handler function, as an argument to the _then_ method of the promise. It isn't usually necessary to assign functions and promises to variables, and a more compact way of representing things, as seen below, is sufficient.

```js
useEffect(() => {
  console.log("effect");
  axios.get("http://localhost:3001/notes").then((response) => {
    console.log("promise fulfilled");
    setNotes(response.data);
  });
}, []);
```

We still have a problem with our application. When adding new notes, they are not stored on the server.

The code for the application, as described so far, can be found in full on [github](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-4), on branch _part2-4_.
