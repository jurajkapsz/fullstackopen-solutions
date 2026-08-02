---
source: https://fullstackopen.com/en/part5/end_to_end_testing
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Test Initialization

Since both tests start in the same way, i.e. by opening the page _[http://localhost:5173](http://localhost:5173)_, it is recommended to isolate the common part in the _beforeEach_ block that is executed before each test:

```js
const { test, describe, expect, beforeEach } = require("@playwright/test");

describe("Note app", () => {
  beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173");
  }); // +

  test("front page can be opened", async ({ page }) => {
    const locator = page.getByText("Notes");
    await expect(locator).toBeVisible();
    await expect(
      page.getByText(
        "Note app, Department of Computer Science, University of Helsinki 2025",
      ),
    ).toBeVisible();
  });

  test("user can log in", async ({ page }) => {
    await page.getByRole("button", { name: "login" }).click();
    await page.getByLabel("username").fill("mluukkai");
    await page.getByLabel("password").fill("salainen");
    await page.getByRole("button", { name: "login" }).click();
    await expect(page.getByText("Matti Luukkainen logged in")).toBeVisible();
  });
});
```
