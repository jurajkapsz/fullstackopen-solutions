---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Rendering the component for tests

We will write our test in the _src/components/Note.test.jsx_ file, which is in the same directory as the component itself.

The first test verifies that the component renders the contents of the note:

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
  expect(element).toBeDefined();
});
```

After the initial configuration, the test renders the component with the [render](https://testing-library.com/docs/react-testing-library/api#render) function provided by the react-testing-library:

```jsx
render(<Note note={note} />);
```

Normally React components are rendered to the [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model). The render method we used renders the components in a format that is suitable for tests without rendering them to the DOM.

We can use the object [screen](https://testing-library.com/docs/queries/about#screen) to access the rendered component. We use screen's method [getByText](https://testing-library.com/docs/queries/bytext) to search for an element that has the note content and ensure that it exists:

```js
const element = screen.getByText(
  "Component testing is done with react-testing-library",
);
expect(element).toBeDefined();
```

The existence of an element is checked using Vitest's [expect](https://vitest.dev/api/expect.html#expect) command. Expect generates an assertion for its argument, the validity of which can be tested using various condition functions. Now we used [toBeDefined](https://vitest.dev/api/expect.html#tobedefined) which tests whether the _element_ argument of expect exists.

Run the test with command _npm test_:

```bash
$ npm test

> notes-frontend@0.0.0 test
> vitest run


 RUN  v3.2.3 /home/vejolkko/repot/fullstack-examples/notes-frontend

 ✓ src/components/Note.test.jsx (1 test) 19ms
   ✓ renders content 18ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  14:31:54
   Duration  874ms (transform 51ms, setup 169ms, collect 19ms, tests 19ms, environment 454ms, prepare 87ms)
```

Eslint complains about the keywords _test_ and _expect_ in the tests. The problem can be solved by adding the following configuration to the _eslint.config.js_ file:

```js
// ...

export default [
  // ...
  {
    files: ["**/*.test.{js,jsx}"],
    languageOptions: { globals: { ...globals.vitest } },
  }, // +
];
```

This is how ESLint is informed that Vitest keywords are globally available in test files.
