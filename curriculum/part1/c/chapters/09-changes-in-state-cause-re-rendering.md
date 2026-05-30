---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Changes in state cause re-rendering

Let's go over the main principles of how an application works once more.

When the application starts, the code in _App_ is executed. This code uses a [useState](https://react.dev/reference/react/useState) hook to create the application state, setting an initial value of the variable _counter_. This component contains the _Display_ component - which displays the counter's value, 0 - and three _Button_ components. The buttons all have event handlers, which are used to change the state of the counter.

When one of the buttons is clicked, the event handler is executed. The event handler changes the state of the _App_ component with the _setCounter_ function. **Calling a function that changes the state causes the component to re-render.**

So, if a user clicks the _plus_ button, the button's event handler changes the value of _counter_ to 1, and the _App_ component is re-rendered. This causes its subcomponents _Display_ and _Button_ to also be re-rendered. _Display_ receives the new value of the counter, 1, as props. The _Button_ components receive event handlers which can be used to change the state of the counter.

To be sure to understand how the program works, let us add some _console.log_ statements to it

```js
const App = () => {
  const [counter, setCounter] = useState(0);
  console.log("rendering with counter value", counter); // +

  const increaseByOne = () => {
    console.log("increasing, value before", counter); // +
    setCounter(counter + 1);
  };

  const decreaseByOne = () => {
    console.log("decreasing, value before", counter); // +
    setCounter(counter - 1);
  };

  const setToZero = () => {
    console.log("resetting to zero, value before", counter); // +
    setCounter(0);
  };

  return (
    <div>
      <Display counter={counter} />
      <Button onClick={increaseByOne} text="plus" />
      <Button onClick={setToZero} text="zero" />
      <Button onClick={decreaseByOne} text="minus" />
    </div>
  );
};
```

Let us now see what gets rendered to the console when the buttons plus, zero and minus are pressed:

![browser showing console with rendering values highlighted](https://fullstackopen.com/static/35d71af37aa6a0940a684a368b0f9eb8/5a190/31.png)

Do not ever try to guess what your code does. It is just better to use _console.log_ and _see with your own eyes_ what it does.
