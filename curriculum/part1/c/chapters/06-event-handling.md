---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Event handling

We have already mentioned the _event handlers_ that are registered to be called when specific events occur a few times in [part 0](https://fullstackopen.com/en/part0). A user's interaction with the different elements of a web page can cause a collection of various kinds of events to be triggered.

Let's change the application so that increasing the counter happens when a user clicks a button, which is implemented with the [button](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button) element.

Button elements support so-called [mouse events](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent), of which [click](https://developer.mozilla.org/en-US/docs/Web/Events/click) is the most common event. The click event on a button can also be triggered with the keyboard or a touch screen despite the name _mouse event_.

In React, [registering an event handler function](https://react.dev/learn/responding-to-events) to the _click_ event happens like this:

```js
const App = () => {
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    console.log("clicked");
  }; // +

  return (
    <div>
      <div>{counter}</div>
      <button onClick={handleClick}>plus</button>
    </div>
  );
};
```

We set the value of the button's _onClick_ attribute to be a reference to the _handleClick_ function defined in the code.

Now every click of the _plus_ button causes the _handleClick_ function to be called, meaning that every click event will log a _clicked_ message to the browser console.

The event handler function can also be defined directly in the value assignment of the onClick-attribute:

```js
const App = () => {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <div>{counter}</div>
      <button onClick={() => console.log("clicked")}>plus</button>
    </div>
  );
};
```

By changing the event handler to the following form

```js
<button onClick={() => setCounter(counter + 1)}>plus</button>
```

we achieve the desired behavior, meaning that the value of _counter_ is increased by one _and_ the component gets re-rendered.

Let's also add a button for resetting the counter:

```js
const App = () => {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <div>{counter}</div>
      <button onClick={() => setCounter(counter + 1)}>plus</button>
      <button onClick={() => setCounter(0)}>zero</button>
    </div>
  );
};
```

Our application is now ready!
