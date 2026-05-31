---
source: https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Do Not Define Components Within Components

Let's start displaying the value of the application in its _Display_ component.

We will change the application by defining a new component inside of the _App_ component.

```js
// This is the right place to define a component
const Button = (props) => <button onClick={props.onClick}>{props.text}</button>;

const App = () => {
  const [value, setValue] = useState(10);

  const setToValue = (newValue) => {
    console.log("value now", newValue);
    setValue(newValue);
  };

  // Do not define components inside another component
  const Display = (props) => <div>{props.value}</div>; // +

  return (
    <div>
      <Display value={value} /> // +
      <Button onClick={() => setToValue(1000)} text="thousand" />
      <Button onClick={() => setToValue(0)} text="reset" />
      <Button onClick={() => setToValue(value + 1)} text="increment" />
    </div>
  );
};
```

The application still appears to work, but **do not implement components like this!** Never define components inside of other components. The method provides no benefits and only leads to problems. One such problem is that React will treat a component defined inside of another component as a "new component" in every render. This makes it impossible for React to optimize the component.

Let's instead move the _Display_ component function to its correct place, which is outside of the _App_ component function:

```js
const Display = (props) => <div>{props.value}</div>;

const Button = (props) => <button onClick={props.onClick}>{props.text}</button>;

const App = () => {
  const [value, setValue] = useState(10);

  const setToValue = (newValue) => {
    console.log("value now", newValue);
    setValue(newValue);
  };

  return (
    <div>
      <Display value={value} />
      <Button onClick={() => setToValue(1000)} text="thousand" />
      <Button onClick={() => setToValue(0)} text="reset" />
      <Button onClick={() => setToValue(value + 1)} text="increment" />
    </div>
  );
};
```
