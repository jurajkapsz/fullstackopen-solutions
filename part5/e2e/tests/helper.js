export const user = {
  name: "Test User",
  username: "test_username",
  password: "test_password",
};

export async function login(page, username, password) {
  await page.getByLabel("Username:").fill(username);
  await page.getByLabel("Password:").fill(password);
  await page.getByRole("button", { name: "Login" }).click();
}
