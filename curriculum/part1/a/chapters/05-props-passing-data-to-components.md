---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# props: passing data to components

It is possible to pass data to components using so-called [props](https://react.dev/learn/passing-props-to-a-component).

Let's modify the component _Hello_ as follows:

```js
const Hello = (props) => {
  // +
  return (
    <div>
      <p>Hello {props.name}</p> // +
    </div>
  );
};
```

Now the function defining the component has a parameter props. As an argument, the parameter receives an object, which has fields corresponding to all the "props" the user of the component defines.

The props are defined as follows:

```js
const App = () => {
  return (
    <div>
      <h1>Greetings</h1>
      <Hello name="George" /> // +
      <Hello name="Daisy" /> // +
    </div>
  );
};
```

There can be an arbitrary number of props and their values can be "hard-coded" strings or the results of JavaScript expressions. If the value of the prop is achieved using JavaScript it must be wrapped with curly braces.

Let's modify the code so that the component _Hello_ uses two props:

```js
const Hello = (props) => {
  console.log(props); // +
  return (
    <div>
      <p>
        Hello {props.name}, you are {props.age} years old // +
      </p>
    </div>
  );
};

const App = () => {
  const name = "Peter"; // +
  const age = 10; // +

  return (
    <div>
      <h1>Greetings</h1>
      <Hello name="Maya" age={26 + 10} /> // +
      <Hello name={name} age={age} /> // +
    </div>
  );
};
```

The props sent by the component _App_ are the values of the variables, the result of the evaluation of the sum expression and a regular string.

Component _Hello_ also logs the value of the object props to the console.

I really hope your console was open. If it was not, remember what you promised:

> _I promise to keep the console open all the time during this course, and for the rest of my life when I'm doing web development_

Software development is hard. It gets even harder if one is not using all the possible available tools such as the web-console and debug printing with _console.log_. Professionals use both _all the time_ and there is no single reason why a beginner should not adopt the use of these wonderful helper methods that will make their life so much easier.
