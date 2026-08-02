---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Debugging tests

We typically run into many different kinds of problems when writing our tests.

Object _screen_ has method [debug](https://testing-library.com/docs/dom-testing-library/api-debugging#screendebug) that can be used to print the HTML of a component to the terminal. If we change the test as follows:

```jsx
import { render, screen } from "@testing-library/react";
import Note from "./Note";

test("renders content", () => {
  const note = {
    content: "Component testing is done with react-testing-library",
    important: true,
  };

  render(<Note note={note} />);

  screen.debug(); // +
  // ...
});
```

the HTML gets printed to the console:

```html
console.log
  <body>
    <div>
      <li
        class="note"
      >
        Component testing is done with react-testing-library
        <button>
          make not important
        </button>
      </li>
    </div>
  </body>
```

It is also possible to use the same method to print a wanted element to console:

```jsx
import { render, screen } from "@testing-library/react";
import Note from "./Note";

test("renders content", () => {
  const note = {
    content: "Component testing is done with react-testing-library",
    important: true,
  };

  render(<Note note={note} />);

  const element = screen.getByText(
    "Component testing is done with react-testing-library",
  );

  screen.debug(element); // +
  // +
  expect(element).toBeDefined();
});
```

Now the HTML of the wanted element gets printed:

```html
<li class="note">
  Component testing is done with react-testing-library
  <button>make not important</button>
</li>
```
