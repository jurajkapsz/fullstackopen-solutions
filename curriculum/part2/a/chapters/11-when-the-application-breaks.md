---
source: https://fullstackopen.com/en/part2/rendering_a_collection_modules
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# When the Application Breaks

Early in your programming career (and even after 30 years of coding like yours truly), what often happens is that the application just completely breaks down. This is even more so the case with dynamically typed languages, such as JavaScript, where the compiler does not check the data type. For instance, function variables or return values.

A "React explosion" can, for example, look like this:

![react sample error](https://fullstackopen.com/static/9c143a2eb0c5f22f1cbd162956cede9c/5a190/3-vite.png)

In these situations, your best way out is the _console.log_ method.

The piece of code causing the explosion is this:

```js
const Course = ({ course }) => (
  <div>
    <Header course={course} />
  </div>
);

const App = () => {
  const course = {
    // ...
  };

  return (
    <div>
      <Course course={course} />
    </div>
  );
};
```

We'll hone in on the reason for the breakdown by adding _console.log_ commands to the code. Because the first thing to be rendered is the _App_ component, it's worth putting the first _console.log_ there:

```js
const App = () => {
  const course = {
    // ...
  }

  console.log('App works...') // +
  return (
    // ..
  )
}
```

To see the printing in the console, we must scroll up over the long red wall of errors.

![initial printing of the console](https://fullstackopen.com/static/33089c485cfa5c056b7260c0e39322ba/5a190/4b.png)

When one thing is found to be working, it's time to log deeper. If the component has been declared as a single statement or a function without a return, it makes printing to the console harder.

```js
const Course = ({ course }) => (
  <div>
    <Header course={course} />
  </div>
);
```

The component should be changed to its longer form for us to add the printing:

```js
const Course = ({ course }) => {
  console.log(course); // +
  return (
    <div>
      <Header course={course} />
    </div>
  );
};
```

Quite often the root of the problem is that the props are expected to be of a different type, or called with a different name than they actually have, and destructuring fails as a result. The problem often begins to solve itself when destructuring is removed and we see what the _props_ contain.

```js
const Course = (props) => {
  console.log(props); // +
  const { course } = props;
  return (
    <div>
      <Header course={course} />
    </div>
  );
};
```

If the problem has still not been resolved, sadly there isn't much to do apart from continuing to bug-hunt by sprinkling more _console.log_ statements around your code.

I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using _console.log_.
