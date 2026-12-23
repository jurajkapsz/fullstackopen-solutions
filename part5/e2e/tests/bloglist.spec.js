import { test, expect, beforeEach, describe } from "@playwright/test";
import { user, login, blog, createBlog } from "./helper";

describe("Blog app", () => {
  beforeEach(async ({ page, request }) => {
    const dbResetResponse = await request.post("/api/testing/reset");
    expect(dbResetResponse.status()).toBe(204);

    const createUserResponse = await request.post("/api/users", {
      data: { ...user },
    });
    expect(createUserResponse.status()).toBe(201);

    await page.goto("/");
  });

  describe("Login", () => {
    test("succeeds with correct credentials", async ({ page }) => {
      await login(page, user.username, user.password);
      await expect(page.getByText(`${user.name} logged in`)).toBeVisible();
    });

    test("fails with wrong credentials", async ({ page }) => {
      await login(page, "unknown_username", "unknown_password");
      await expect(
        page.getByText("Invalid username or password"),
      ).toBeVisible();
    });
  });

  describe("Blog", () => {
    test("logged-in user can create a blog", async ({ page }) => {
      await login(page, user.username, user.password);
      await expect(page.getByText(`${user.name} logged in`)).toBeVisible();
      await createBlog(page, blog.title, blog.author, blog.url);
      await expect(
        page.getByText(`blog added`, { exact: false }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: blog.title, exact: false }),
      ).toBeVisible();
    });

    test("logged-in user can like a blog", async ({ page }) => {
      await login(page, user.username, user.password);
      await expect(page.getByText(`${user.name} logged in`)).toBeVisible();
      await createBlog(page, blog.title, blog.author, blog.url);
      await expect(
        page.getByText(`blog added`, { exact: false }),
      ).toBeVisible();
      await page.getByRole("link", { name: blog.title, exact: false }).click();
      await page.getByRole("button", { name: "Like" }).click();
      await expect(page.getByText(`liked`, { exact: false })).toBeVisible();
    });

    test("a blog owner can delete their blog", async ({ page }) => {
      await login(page, user.username, user.password);
      await expect(page.getByText(`${user.name} logged in`)).toBeVisible();
      await createBlog(page, blog.title, blog.author, blog.url);
      await expect(
        page.getByText(`blog added`, { exact: false }),
      ).toBeVisible();
      await page.getByRole("link", { name: blog.title, exact: false }).click();
      await expect(
        page.getByRole("heading", { name: blog.title, exact: false }),
      ).toBeVisible();
      await expect(page.locator("p")).toContainText(user.name);

      page.once("dialog", (dialog) => dialog.accept());

      await page.getByRole("button", { name: "Remove" }).click();
      await expect(page.getByText(`deleted`, { exact: false })).toBeVisible();

      await expect(
        page.getByRole("link", { name: blog.title, exact: false }),
      ).toHaveCount(0);
    });
  });
});
