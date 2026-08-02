---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Searching for content in a component

The react-testing-library package offers many different ways of investigating the content of the component being tested. In reality, the _expect_ in our test is not needed at all:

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

  expect(element).toBeDefined(); // +
});
```

Test fails if _getByText_ does not find the element it is looking for.

The _getByText_ command, by default, searches for an element that contains only the **text provided as a parameter** and nothing else. Let us assume that a component would render text to an HTML element as follows:

```jsx
const Note = ({ note, toggleImportance }) => {
  const label = note.important ? "make not important" : "make important";

  return (
    <li className="note">
      Your awesome note: {note.content}
      <button onClick={toggleImportance}>{label}</button>
    </li>
  );
};

export default Note;
```

The _getByText_ method that the test uses does _not_ find the element:

```jsx
test("renders content", () => {
  const note = {
    content: "Does not work anymore :(",
    important: true,
  };

  render(<Note note={note} />);

  const element = screen.getByText("Does not work anymore :(");

  expect(element).toBeDefined();
});
```

If we want to look for an element that _contains_ the text, we could use an extra option:

```js
const element = screen.getByText("Does not work anymore :(", { exact: false });
```

or we could use the _findByText_ method:

```js
const element = await screen.findByText("Does not work anymore :(");
```

It is important to notice that, unlike the other _ByText_ methods, _findByText_ returns a promise!

There are situations where yet another form of the _queryByText_ method is useful. The method returns the element but _it does not cause an exception_ if it is not found.

We could eg. use the method to ensure that something _is not rendered_ to the component:

```jsx
test("does not render this", () => {
  const note = {
    content: "This is a reminder",
    important: true,
  };

  render(<Note note={note} />);

  const element = screen.queryByText("do not want this thing to be rendered");
  expect(element).toBeNull();
});
```

Other methods also exist, such as [getByTestId](https://testing-library.com/docs/queries/bytestid/), which searches for elements based on id fields specifically created for testing purposes.

We could also use [CSS-selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) to find rendered elements by using the method [querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) of the object [container](https://testing-library.com/docs/react-testing-library/api/#container-1) that is one of the fields returned by the render:

```jsx
import { render, screen } from "@testing-library/react";
import Note from "./Note";

test("renders content", () => {
  const note = {
    content: "Component testing is done with react-testing-library",
    important: true,
  };

  const { container } = render(<Note note={note} />); // +

  const div = container.querySelector(".note"); // +
  expect(div).toHaveTextContent(
    "Component testing is done with react-testing-library",
  ); // +
});
```

It is, however, recommended to search for elements primarily using methods other than the _container_ object and CSS selectors. CSS attributes can often be changed without affecting the application's functionality, and users are not aware of them. It is better to search for elements based on properties visible to the user, for example, by using the _getByText_ method. This way, the tests better simulate the actual nature of the component and how a user would find the element on the screen.
