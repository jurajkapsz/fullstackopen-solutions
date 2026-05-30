---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Refactoring the components

The component displaying the value of the counter is as follows:

```js
const Display = (props) => {
  return <div>{props.counter}</div>;
};
```

The component only uses the _counter_ field of its _props_. This means we can simplify the component by using [destructuring](https://fullstackopen.com/en/part1/component_state_event_handlers#destructuring), like so:

```js
const Display = ({ counter }) => {
  return <div>{counter}</div>;
};
```

The function defining the component contains only the return statement, so we can define the function using the more compact form of arrow functions:

```js
const Display = ({ counter }) => <div>{counter}</div>;
```

We can simplify the Button component as well.

```js
const Button = (props) => {
  return <button onClick={props.onClick}>{props.text}</button>;
};
```

We can use destructuring to get only the required fields from _props_, and use the more compact form of arrow functions:

```js
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;
```

This approach works because the component contains only a single return statement, making it possible to use the concise arrow function syntax.
