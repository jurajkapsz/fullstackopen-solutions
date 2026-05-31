---
source: https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Update of the state is asynchronous

Let's expand the application so that it keeps track of the total number of button presses in the state _total_, whose value is always updated when the buttons are pressed:

```js
const App = () => {
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [allClicks, setAll] = useState([]);
  const [total, setTotal] = useState(0); // +

  const handleLeftClick = () => {
    setAll(allClicks.concat("L"));
    setLeft(left + 1);
    setTotal(left + right); // +
  };

  const handleRightClick = () => {
    setAll(allClicks.concat("R"));
    setRight(right + 1);
    setTotal(left + right); // +
  };

  return (
    <div>
      {left}
      <button onClick={handleLeftClick}>left</button>
      <button onClick={handleRightClick}>right</button>
      {right}
      <p>{allClicks.join(" ")}</p>
      <p>total {total}</p> // +
    </div>
  );
};
```

The solution does not quite work:

![browser showing 2 left|right 1, RLL total 2](https://fullstackopen.com/static/42a47b8a474a342a236ef0d153be3caa/5a190/33.png)

The total number of button presses is consistently one less than the actual amount of presses, for some reason.

Let us add couple of console.log statements to the event handler:

```js
const App = () => {
  // ...
  const handleLeftClick = () => {
    setAll(allClicks.concat("L"));
    console.log("left before", left); // +
    setLeft(left + 1);
    console.log("left after", left); // +
    setTotal(left + right);
  };

  // ...
};
```

The console reveals the problem

![devtools console showing left before 4 and left after 4](https://fullstackopen.com/static/a6c05c374c755e4a30d89756ed617da6/5a190/32.png)

Even though a new value was set for _left_ by calling _setLeft(left + 1)_, the old value persists despite the update. As a result, the attempt to count button presses produces a result that is too small:

```js
setTotal(left + right);
```

The reason for this is that a state update in React happens [asynchronously](https://react.dev/learn/queueing-a-series-of-state-updates), i.e. not immediately but "at some point" after the current component function is finished, before the component is rendered again.

We can fix the app as follows:

```js
const App = () => {
  // ...
  const handleLeftClick = () => {
    setAll(allClicks.concat("L"));
    const updatedLeft = left + 1;
    setLeft(updatedLeft);
    setTotal(updatedLeft + right);
  };

  // ...
};
```

So now the number of button presses is definitely based on the correct number of left button presses.

We can also handle asynchronous updates for the right button:

```js
const App = () => {
  // ...
  const handleRightClick = () => {
    setAll(allClicks.concat("R"));
    const updatedRight = right + 1;
    setRight(updatedRight);
    setTotal(left + updatedRight);
  };

  // ...
};
```
