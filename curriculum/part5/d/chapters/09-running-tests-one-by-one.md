---
source: https://fullstackopen.com/en/part5/end_to_end_testing
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Running tests one by one

By default, Playwright always runs all tests, and as the number of tests increases, it becomes time-consuming. When developing a new test or debugging a broken one, the test can be defined instead than with the command _test_, with the command _test.only_, in which case Playwright will run only that test:

```js
describe(() => {
  // this is the only test executed!
  test.only("login fails with wrong password", async ({ page }) => {
    // ...
  }); // +

  // this test is skipped...
  test("user can login with correct credentials", async ({ page }) => {
    // ...
  });

  // ...
});
```

When the test is ready, _only_ can and **should** be deleted.

Another option to run a single test is to use a command line parameter:

```text
npm test -- -g "login fails with wrong password"
```
