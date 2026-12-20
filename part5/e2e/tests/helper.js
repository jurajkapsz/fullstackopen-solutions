export const user = {
  name: "Test User",
  username: "test_username",
  password: "test_password",
};

export const blog = {
  title: "New Blog Title",
  author: "New Blog Author",
  url: "https://blog.example.com",
};

export async function login(page, username, password) {
  await page.getByLabel("Username:").fill(username);
  await page.getByLabel("Password:").fill(password);
  await page.getByRole("button", { name: "Login" }).click();
}

export async function createBlog(page, title, author, url) {
  await page.getByRole("button", { name: "Create New Blog" }).click();
  await page.getByLabel("Title:").fill(title);
  await page.getByLabel("Author:").fill(author);
  await page.getByLabel("URL:").fill(url);
  await page.getByRole("button", { name: "Create" }).click();
}
