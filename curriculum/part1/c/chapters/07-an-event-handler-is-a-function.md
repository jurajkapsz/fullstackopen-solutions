---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# An event handler is a function

We define the event handlers for our buttons where we declare their _onClick_ attributes:

```js
<button onClick={() => setCounter(counter + 1)}>plus</button>
```

What if we tried to define the event handlers in a simpler form?

```js
<button onClick={setCounter(counter + 1)}>plus</button>
```

This would completely break our application.

What's going on? An event handler is supposed to be either a _function_ or a _function reference_, and when we write:

```js
<button onClick={setCounter(counter + 1)}>
```

the event handler is actually a _function call_. In many situations this is ok, but not in this particular situation. In the beginning, the value of the _counter_ variable is 0. When React renders the component for the first time, it executes the function call _setCounter(0+1)_, and changes the value of the component's state to 1. This will cause the component to be re-rendered, React will execute the setCounter function call again, and the state will change leading to another re-render...

Let's define the event handlers like we did before:

```js
<button onClick={() => setCounter(counter + 1)}>plus</button>
```

Now the button's attribute which defines what happens when the button is clicked - _onClick_ - has the value _() => setCounter(counter + 1)_. The setCounter function is called only when a user clicks the button.

Usually defining event handlers within JSX-templates is not a good idea. Here it's ok, because our event handlers are so simple.

Let's separate the event handlers into separate functions anyway:

```js
const App = () => {
  const [counter, setCounter] = useState(0);

  const increaseByOne = () => setCounter(counter + 1); // +

  const setToZero = () => setCounter(0); // +

  return (
    <div>
      <div>{counter}</div>
      <button onClick={increaseByOne}>plus</button>
      <button onClick={setToZero}>zero</button>
    </div>
  );
};
```

Here, the event handlers have been defined correctly. The value of the _onClick_ attribute is a variable containing a reference to a function:

```js
<button onClick={increaseByOne}>plus</button>
```
