---
source: https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Passing Event Handlers to Child Components

Let's extract the button into its own component:

```js
const Button = (props) => <button onClick={props.onClick}>{props.text}</button>;
```

The component gets the event handler function from the _onClick_ prop, and the text of the button from the _text_ prop. Lets use the new component:

```js
const App = (props) => {
  // ...
  return (
    <div>
      {value}
      <Button onClick={() => setToValue(1000)} text="thousand" /> // +
      <Button onClick={() => setToValue(0)} text="reset" /> // +
      <Button onClick={() => setToValue(value + 1)} text="increment" /> // +
    </div>
  );
};
```

Using the _Button_ component is simple, although we have to make sure that we use the correct attribute names when passing props to the component.

![using correct attribute names code screenshot](https://fullstackopen.com/static/065d96e37774cb6ccb206a39ba9c6cef/5a190/12f.png)
