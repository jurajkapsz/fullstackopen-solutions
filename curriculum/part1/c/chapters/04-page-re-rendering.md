---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Page re-rendering

Up to this point, our applications have been static — their appearance remains unchanged after the initial rendering. But what if we wanted to create a counter that increases in value, either over time or when a button is clicked?

Let's start with the following. File _App.jsx_ becomes:

```js
const App = (props) => {
  const { counter } = props;
  return <div>{counter}</div>;
};

export default App;
```

And file _main.jsx_ becomes:

```js
import ReactDOM from "react-dom/client";

import App from "./App";

let counter = 1;

ReactDOM.createRoot(document.getElementById("root")).render(
  <App counter={counter} />,
);
```

The App component is given the value of the counter via the _counter_ prop. This component renders the value to the screen. What happens when the value of _counter_ changes? Even if we were to add the following

```js
counter += 1;
```

the component won't re-render. We can get the component to re-render by calling the _render_ method a second time, e.g. in the following way:

```js
let counter = 1;

const root = ReactDOM.createRoot(document.getElementById("root"));

const refresh = () => {
  root.render(<App counter={counter} />);
};

refresh();
counter += 1;
refresh();
counter += 1;
refresh();
```

The re-rendering command has been wrapped inside of the _refresh_ function to cut down on the amount of copy-pasted code.

Now the component _renders three times_, first with the value 1, then 2, and finally 3. However, values 1 and 2 are displayed on the screen for such a short amount of time that they can't be noticed.

We can implement slightly more interesting functionality by re-rendering and incrementing the counter every second by using [setInterval](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setInterval):

```js
setInterval(() => {
  refresh();
  counter += 1;
}, 1000);
```

Making repeated calls to the _render_ method is not the recommended way to re-render components. Next, we'll introduce a better way of accomplishing this effect.
