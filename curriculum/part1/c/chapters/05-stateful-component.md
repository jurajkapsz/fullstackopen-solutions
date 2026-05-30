---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Stateful component

All of our components up till now have been simple in the sense that they have not contained any state that could change during the lifecycle of the component.

Next, let's add state to our application's _App_ component with the help of React's [state hook](https://react.dev/learn/state-a-components-memory).

We will change the application as follows. _main.jsx_ goes back to:

```js
import ReactDOM from "react-dom/client";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

and _App.jsx_ changes to the following:

```js
import { useState } from "react"; // +

const App = () => {
  const [counter, setCounter] = useState(0); // +

  setTimeout(() => setCounter(counter + 1), 1000); // +

  return <div>{counter}</div>;
};

export default App;
```

In the first row, the file imports the _useState_ function:

```js
import { useState } from "react";
```

The function body that defines the component begins with the function call:

```js
const [counter, setCounter] = useState(0);
```

The function call adds _state_ to the component and renders it initialized with the value zero. The function returns an array that contains two items. We assign the items to the variables _counter_ and _setCounter_ by using the destructuring assignment syntax shown earlier.

The _counter_ variable is assigned the initial value of _state_, which is zero. The variable _setCounter_ is assigned a function that will be used to _modify the state_.

The application calls the [setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout) function and passes it two parameters: a function to increment the counter state and a timeout of one second:

```js
setTimeout(() => setCounter(counter + 1), 1000);
```

The function passed as the first parameter to the _setTimeout_ function is invoked one second after calling the _setTimeout_ function

```js
() => setCounter(counter + 1);
```

When the state modifying function _setCounter_ is called, _React re-renders the component_ which means that the function body of the component function gets re-executed:

```js
() => {
  const [counter, setCounter] = useState(0);

  setTimeout(() => setCounter(counter + 1), 1000);

  return <div>{counter}</div>;
};
```

The second time the component function is executed it calls the _useState_ function and returns the new value of the state: 1. Executing the function body again also makes a new function call to _setTimeout_, which executes the one-second timeout and increments the _counter_ state again. Because the value of the _counter_ variable is 1, incrementing the value by 1 is essentially the same as an expression setting the value of _counter_ to 2.

```js
() => setCounter(2);
```

Meanwhile, the old value of _counter_ - "1" - is rendered to the screen.

Every time the _setCounter_ modifies the state it causes the component to re-render. The value of the state will be incremented again after one second, and this will continue to repeat for as long as the application is running.

If the component doesn't render when you think it should, or if it renders at the "wrong time", you can debug the application by logging the values of the component's variables to the console. If we make the following additions to our code:

```js
const App = () => {
  const [counter, setCounter] = useState(0);

  setTimeout(() => setCounter(counter + 1), 1000);

  console.log("rendering...", counter); // +

  return <div>{counter}</div>;
};
```

It's easy to follow and track the calls made to the _App_ component's render function:

![screenshot of rendering log on dev tools](https://fullstackopen.com/static/eb93a613b875efbcb9e28207f96593f5/5a190/4e.png)
