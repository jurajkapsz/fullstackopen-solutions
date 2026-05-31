---
source: https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Debugging React applications

A large part of a typical developer's time is spent on debugging and reading existing code. Every now and then we do get to write a line or two of new code, but a large part of our time is spent trying to figure out why something is broken or how something works. Good practices and tools for debugging are extremely important for this reason.

Lucky for us, React is an extremely developer-friendly library when it comes to debugging.

Before we move on, let us remind ourselves of one of the most important rules of web development.

## The first rule of web development

> **Keep the browser's developer console open at all times.**
>
> The _Console_ tab in particular should always be open, unless there is a specific reason to view another tab.

Keep both your code and the web page open together **at the same time, all the time**.

If and when your code fails to compile and your browser lights up like a Christmas tree:

![screenshot of error pointing at the code line where it has been generated](https://fullstackopen.com/static/f23ab2e844120e0ba8cb57f4f98dd82d/5a190/6x.png)

don't write more code but rather find and fix the problem **immediately**. There has yet to be a moment in the history of coding where code that fails to compile would miraculously start working after writing large amounts of additional code. I highly doubt that such an event will transpire during this course either.

Old-school, print-based debugging is always a good idea. If the component

```js
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;
```

is not working as intended, it's useful to start printing its variables out to the console. In order to do this effectively, we must transform our function into the less compact form and receive the entire props object without destructuring it immediately:

```js
const Button = (props) => {
  console.log(props); // +
  const { onClick, text } = props;
  return <button onClick={onClick}>{text}</button>;
};
```

This will immediately reveal if, for instance, one of the attributes has been misspelled when using the component.

**NB** When you use _console.log_ for debugging, don't combine _objects_ in a Java-like fashion by using the plus operator:

```js
console.log("props value is " + props);
```

If you do that, you will end up with a rather uninformative log message:

```js
props value is [object Object]
```

Instead, separate the things you want to log to the console with a comma:

```js
console.log("props value is", props);
```

In this way, the separated items will all be available in the browser console for further inspection.

Logging output to the console is by no means the only way of debugging our applications. You can pause the execution of your application code in the Chrome developer console's _debugger_, by writing the command [debugger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger) anywhere in your code.

The execution will pause once it arrives at a point where the _debugger_ command gets executed:

![debugger paused in dev tools](https://fullstackopen.com/static/4a4bced189180676ff4019f459be833e/5a190/7a.png)

By going to the _Console_ tab, it is easy to inspect the current state of variables:

![console inspection screenshot](https://fullstackopen.com/static/5ba1388f4d17134dcfc62fbeb2251421/5a190/8a.png)

Once the cause of the bug is discovered you can remove the _debugger_ command and refresh the page.

The debugger also enables us to execute our code line by line with the controls found on the right-hand side of the _Sources_ tab.

You can also access the debugger without the _debugger_ command by adding breakpoints in the _Sources_ tab. Inspecting the values of the component's variables can be done in the _Scope_\-section:

![breakpoint example in devtools](https://fullstackopen.com/static/c8c143bb940ecd99aea4dc4a1c0239f2/5a190/9a.png)

It is highly recommended to add the [React developer tools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) extension to Chrome. It adds a new _Components_ tab to the developer tools. The new developer tools tab can be used to inspect the different React elements in the application, along with their state and props:

![screenshot react developer tools extension](https://fullstackopen.com/static/868d25a33097ce816e22a31376f5743e/5a190/10ea.png)

The _App_ component's state is defined like so:

```js
const [left, setLeft] = useState(0);
const [right, setRight] = useState(0);
const [allClicks, setAll] = useState([]);
```

Dev tools show the state of hooks in the order of their definition:

![state of hooks in react dev tools](https://fullstackopen.com/static/c7716caaa5b3f3b3b5687e05e188b88f/5a190/11ea.png)

The first _State_ contains the value of the _left_ state, the next contains the value of the _right_ state and the last contains the value of the _allClicks_ state.

You can also learn about debugging JavaScript in Chrome, for example, with the [Chrome DevTools guide video](https://developer.chrome.com/docs/devtools/javascript).
