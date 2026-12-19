import { test, expect, beforeEach, describe } from "@playwright/test";
import { user, login } from "./helper";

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
});
