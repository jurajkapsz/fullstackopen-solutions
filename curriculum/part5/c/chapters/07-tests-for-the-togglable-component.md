---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Tests for the _Togglable_ component

Let's write a few tests for the _Togglable_ component. The tests are shown below:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Togglable from "./Togglable";

describe("<Togglable />", () => {
  beforeEach(() => {
    render(
      <Togglable buttonLabel="show...">
        <div>togglable content</div>
      </Togglable>,
    );
  });

  test("renders its children", () => {
    screen.getByText("togglable content");
  });

  test("at start the children are not displayed", () => {
    const element = screen.getByText("togglable content");
    expect(element).not.toBeVisible();
  });

  test("after clicking the button, children are displayed", async () => {
    const user = userEvent.setup();
    const button = screen.getByText("show...");
    await user.click(button);

    const element = screen.getByText("togglable content");
    expect(element).toBeVisible();
  });
});
```

The _beforeEach_ function gets called before each test, which then renders the _Togglable_ component.

The first test verifies that the _Togglable_ component renders its child component

```jsx
<div>togglable content</div>
```

The remaining tests use the _toBeVisible_ method to verify that the child component of the _Togglable_ component is not visible initially, i.e. that the style of the _div_ element contains _{ display: 'none' }_. Another test verifies that when the button is pressed the component is visible, meaning that the style for hiding it _is no longer_ assigned to the component.

Let's also add a test that can be used to verify that the visible content can be hidden by clicking the second button of the component:

```js
describe("<Togglable />", () => {
  // ...

  test("toggled content can be closed", async () => {
    const user = userEvent.setup();
    const button = screen.getByText("show...");
    await user.click(button);

    const closeButton = screen.getByText("cancel");
    await user.click(closeButton);

    const element = screen.getByText("togglable content");
    expect(element).not.toBeVisible();
  });
});
```
