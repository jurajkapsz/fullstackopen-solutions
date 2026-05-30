---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Component

The file _App.jsx_ now defines a [React component](https://react.dev/learn/your-first-component) with the name _App_. The command on the final line of file _main.jsx_

```js
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

renders its contents into the _div_-element, defined in the file _index.html_, having the _id_ value 'root'.

By default, the file _index.html_ doesn't contain any HTML markup that is visible to us in the browser:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>part1</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

You can try adding there some HTML to the file. However, when using React, all content that needs to be rendered is usually defined as React components.

Let's take a closer look at the code defining the component:

```js
const App = () => (
  <div>
    <p>Hello world</p>
  </div>
);
```

As you probably guessed, the component will be rendered as a _div_-tag, which wraps a _p_-tag containing the text _Hello world_.

Technically the component is defined as a JavaScript function. The following is a function (which does not receive any parameters):

```js
() => (
  <div>
    <p>Hello world</p>
  </div>
);
```

The function is then assigned to a constant variable _App_:

```js
const App = ...
```

There are a few ways to define functions in JavaScript. Here we will use [arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions), which are described in a version of JavaScript known as [ECMAScript 6](https://262.ecma-international.org/6.0/index.html?_gl=1*xxe99l*_ga*MjA1MjAzOTEwMC4xNzc0MjU2OTkx*_ga_TDCK4DWEPP*czE3NzQyNTY5OTEkbzEkZzEkdDE3NzQyNTczNzUkajYwJGwwJGgw), also called ES6.

Because the function consists of only a single expression we have used a shorthand, which represents this piece of code:

```js
const App = () => {
  return (
    <div>
      <p>Hello world</p>
    </div>
  );
};
```

In other words, the function returns the value of the expression.

The function defining the component may contain any kind of JavaScript code. Modify your component to be as follows:

```js
const App = () => {
  console.log("Hello from component");
  return (
    <div>
      <p>Hello world</p>
    </div>
  );
};

export default App;
```

and observe what happens in the browser console

![browser console showing console log with arrow to "Hello from component"](https://fullstackopen.com/static/4a9dce49d75016ac6b0a1ef1671816b3/5a190/30.png)

The first rule of frontend web development:

> _keep the console open all the time_

Let us repeat this together: _I promise to keep the console open all the time_ during this course, and for the rest of my life when I'm doing web development.

It is also possible to render dynamic content inside of a component.

Modify the component as follows:

```js
const App = () => {
  const now = new Date();
  const a = 10;
  const b = 20;
  console.log(now, a + b);

  return (
    <div>
      <p>Hello world, it is {now.toString()}</p>
      <p>
        {a} plus {b} is {a + b}
      </p>
    </div>
  );
};
```

Any JavaScript code within the curly braces is evaluated and the result of this evaluation is embedded into the defined place in the HTML produced by the component.

Note that you should not remove the line at the bottom of the component

```js
export default App;
```

The export is not shown in most of the examples of the course material. Without the export the component and the whole app breaks down.

Did you remember your promise to keep the console open? What was printed out there?
