---
source: https://fullstackopen.com/en/part5/end_to_end_testing
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Writing on the form

Let's write a new test that tries to log into the application. Let's assume that a user is stored in the database, with username _mluukkai_ and password _salainen_.

Let's start by opening the login form.

```js
describe("Note app", () => {
  // ...

  test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173");

    await page.getByRole("button", { name: "login" }).click();
  });
});
```

The test first uses the method [page.getByRole](https://playwright.dev/docs/api/class-page#page-get-by-role) to retrieve the button based on its text. The method returns the [Locator](https://playwright.dev/docs/api/class-locator) corresponding to the Button element. Pressing the button is performed using the Locator method [click](https://playwright.dev/docs/api/class-locator#locator-click).

When developing tests, you could use Playwright's [UI mode](https://playwright.dev/docs/test-ui-mode), i.e. the user interface version. Let's start the tests in UI mode as follows:

```text
npm test -- --ui
```

We now see that the test finds the button

![playwright UI rendering the notes app while testing it](https://fullstackopen.com/static/a35101d3c0cd850939891db91925c5d9/5a190/play4.png)

After clicking, the form will appear

![playwright UI rendering the login form of the notes app](https://fullstackopen.com/static/b2a3d1b8d09c9167cb8d0302649b3bf8/5a190/play5.png)

When the form is opened, the test should look for the text fields and enter the username and password in them. Let's make the first attempt using the method [page.getByRole](https://playwright.dev/docs/api/class-page#page-get-by-role):

```js
describe("Note app", () => {
  // ...

  test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173");

    await page.getByRole("button", { name: "login" }).click();
    await page.getByRole("textbox").fill("mluukkai"); // +
  });
});
```

This results to an error:

```text
Error: locator.fill: Error: strict mode violation: getByRole('textbox') resolved to 2 elements:
  1) <input value=""/> aka locator('div').filter({ hasText: /^username$/ }).getByRole('textbox')
  2) <input value="" type="password"/> aka locator('input[type="password"]')
```

The problem now is that _getByRole_ finds two text fields, and calling the [fill](https://playwright.dev/docs/api/class-locator#locator-fill) method fails, because it assumes that there is only one text field found. One way around the problem is to use the methods [first](https://playwright.dev/docs/api/class-locator#locator-first) and [last](https://playwright.dev/docs/api/class-locator#locator-last):

```js
describe("Note app", () => {
  // ...

  test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173");

    await page.getByRole("button", { name: "login" }).click();
    await page.getByRole("textbox").first().fill("mluukkai"); // +
    await page.getByRole("textbox").last().fill("salainen"); // +
    await page.getByRole("button", { name: "login" }).click(); // +

    await expect(page.getByText("Matti Luukkainen logged in")).toBeVisible(); // +
  });
});
```

After writing in the text fields, the test presses the _login_ button and checks that the application renders the logged-in user's information on the screen.

If there were more than two text fields, using the methods _first_ and _last_ would not be enough. One possibility would be to use the [all](https://playwright.dev/docs/api/class-locator#locator-all) method, which turns the found locators into an array that can be indexed:

```js
describe("Note app", () => {
  // ...
  test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173");

    await page.getByRole("button", { name: "login" }).click();
    const textboxes = await page.getByRole("textbox").all(); // +
    await textboxes[0].fill("mluukkai"); // +
    await textboxes[1].fill("salainen"); // +

    await page.getByRole("button", { name: "login" }).click();

    await expect(page.getByText("Matti Luukkainen logged in")).toBeVisible();
  });
});
```

Both this and the previous version of the test work. However, both are problematic to the extent that if the registration form is changed, the tests may break, as they rely on the fields to be on the page in a certain order.

If an element is difficult to locate in tests, you can assign it a separate _test-id_ attribute and find the element in tests using the [getByTestId](https://playwright.dev/docs/api/class-page#page-get-by-test-id) method.

Let's now take advantage of the existing elements of the login form. The input fields of the login form have been assigned unique _labels_:

```jsx
// ...
<form onSubmit={handleSubmit}>
  <div>
    <label>
      username
      <input type="text" value={username} onChange={handleUsernameChange} />
    </label>
  </div>
  <div>
    <label>
      password
      <input type="password" value={password} onChange={handlePasswordChange} />
    </label>
  </div>
  <button type="submit">login</button>
</form>
// ...
```

Input fields can and should be located in tests using _labels_ with the [getByLabel](https://playwright.dev/docs/api/class-page#page-get-by-label) method:

```js
describe("Note app", () => {
  // ...

  test("user can log in", async ({ page }) => {
    await page.goto("http://localhost:5173");

    await page.getByRole("button", { name: "login" }).click();
    await page.getByLabel("username").fill("mluukkai"); // +
    await page.getByLabel("password").fill("salainen"); // +

    await page.getByRole("button", { name: "login" }).click();

    await expect(page.getByText("Matti Luukkainen logged in")).toBeVisible();
  });
});
```

When locating elements, it makes sense to aim to utilize the content visible to the user in the interface, as this best simulates how a user would actually find the desired input field while navigating the application.

Note that passing the test at this stage requires that there is a user in the _test_ database of the backend with username _mluukkai_ and password _salainen_. Create a user if needed!
