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

  test("Login form is shown", async ({ page }) => {
    await expect(page.getByText("Log in to application")).toBeVisible();
    await expect(page.getByLabel("Username:")).toBeVisible();
    await expect(page.getByLabel("Password:")).toBeVisible();
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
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

  test("a new blog can be created", async ({ page }) => {
    await login(page, user.username, user.password);
    await createBlog(page, blog.title, blog.author, blog.url);
    await expect(page.getByText(`${blog.title} added`)).toBeVisible();
    await expect(
      page
        .locator("article")
        .filter({ hasText: `${blog.title} by ${blog.author}` }),
    ).toBeVisible();
  });

  test("a blog can be liked", async ({ page }) => {
    await login(page, user.username, user.password);
    await createBlog(page, blog.title, blog.author, blog.url);
    const article = page.locator("article");
    await article.getByRole("button", { name: "view" }).click();
    await expect(article.locator("p")).toContainText("likes 0");
    await article.getByRole("button", { name: "Like" }).click();
    await expect(article.locator("p")).toContainText("likes 1");
  });

  test("a blog owner can delete their blog", async ({ page }) => {
    await login(page, user.username, user.password);
    await createBlog(page, blog.title, blog.author, blog.url);
    const article = page.locator("article");
    await article.getByRole("button", { name: "view" }).click();
    await expect(article.locator("p")).toContainText(user.name);

    page.once("dialog", (dialog) => dialog.accept());

    await article.getByRole("button", { name: "Remove" }).click();
    await expect(
      page.getByText(`Blog ${blog.title} was deleted`),
    ).toBeVisible();

    await expect(page.locator("article")).toHaveCount(0);
  });

  test("only blog owner can see blog post delete button", async ({
    page,
    request,
  }) => {
    const anotherUser = {
      name: "Another User",
      username: "another_username",
      password: "another_password",
    };
    const anotherBlog = {
      title: "Another Blog Title",
      author: "Another Blog Author",
      url: "https://another.example.com",
    };

    const createAnotherUserResponse = await request.post("/api/users", {
      data: {
        name: "Another User",
        username: "another_username",
        password: "another_password",
      },
    });
    expect(createAnotherUserResponse.status()).toBe(201);

    await login(page, anotherUser.username, anotherUser.password);
    await createBlog(
      page,
      anotherBlog.title,
      anotherBlog.author,
      anotherBlog.url,
    );
    const anotherArticle = page.locator("article").filter({
      hasText: `${anotherBlog.title} by ${anotherBlog.author}`,
    });

    await page.getByRole("button", { name: "Logout" }).click();

    await login(page, user.username, user.password);
    await createBlog(page, blog.title, blog.author, blog.url);

    const article = page.locator("article").filter({
      hasText: `${blog.title} by ${blog.author}`,
    });

    await article.getByRole("button", { name: "view" }).click();
    await expect(article.getByRole("button", { name: "Remove" })).toHaveCount(
      1,
    );

    await anotherArticle.getByRole("button", { name: "view" }).click();
    await expect(
      anotherArticle.getByRole("button", { name: "Remove" }),
    ).toHaveCount(0);
  });
});
