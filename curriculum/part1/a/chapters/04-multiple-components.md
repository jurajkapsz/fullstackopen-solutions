---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Multiple components

Let's modify the file _App.jsx_ as follows:

```js
const Hello = () => {
  return (
    <div>
      <p>Hello world</p>
    </div>
  );
}; // +

const App = () => {
  return (
    <div>
      <h1>Greetings</h1>
      <Hello /> // +
    </div>
  );
};
```

We have defined a new component _Hello_ and used it inside the component _App_. Naturally, a component can be used multiple times:

```js
const App = () => {
  return (
    <div>
      <h1>Greetings</h1>
      <Hello />
      <Hello /> // +
      <Hello /> // +
    </div>
  );
};
```

**NB**: _export_ at the bottom is left out in these _examples_, now and in the future. It is still needed for the code to work

Writing components with React is easy, and by combining components, an even more complex application can be kept fairly maintainable. Indeed, a core philosophy of React is composing applications from many specialized reusable components.

Another strong convention is the idea of a _root component_ called _App_ at the top of the component tree of the application. Nevertheless, as we will learn in [part 6](https://fullstackopen.com/en/part6), there are situations where the component _App_ is not exactly the root, but is wrapped within an appropriate utility component.
