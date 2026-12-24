import { describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "./Blog";

describe("<Blog />", () => {
  const blog = {
    title: "Test Blog Title",
    author: "Test Blog Author",
    url: "https://blog.example.com",
    likes: 0,
    user: {
      id: "11a",
      name: "Test User",
    },
  };

  test("displays full blog detail without action buttons to unauthenticated users", () => {
    render(<Blog blog={blog} />);

    const titleElement = screen.getByText(blog.title, { exact: false });
    const authorElement = screen.getByText(blog.author, { exact: false });
    const urlElement = screen.getByText("https://blog.example.com");
    const likesElement = screen.getByText("likes", { exact: false });

    expect(titleElement).toBeInTheDocument();
    expect(authorElement).toBeInTheDocument();
    expect(urlElement).toBeInTheDocument();
    expect(likesElement).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Like" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove" }),
    ).not.toBeInTheDocument();
  });

  test("logged-in users see only like button on a blog post they did not create", () => {
    render(<Blog blog={blog} loggedInUserId={"22b"} />);

    const article = screen.getByRole("article");
    const buttons = within(article).getAllByRole("button");

    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAccessibleName("Like");
  });

  test("blog's creator sees the like and remove buttons", () => {
    render(<Blog blog={blog} loggedInUserId={blog.user.id} />);

    expect(screen.getByRole("button", { name: "Like" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove" })).toBeInTheDocument();
  });

  test("like button allows multiple likes", async () => {
    const handleLike = vi.fn();
    render(
      <Blog
        blog={blog}
        handleLike={handleLike}
        loggedInUserId={blog.user.id}
      />,
    );

    const user = userEvent.setup();
    const likeButton = screen.getByRole("button", { name: "Like" });
    await user.click(likeButton);
    await user.click(likeButton);

    expect(handleLike.mock.calls).toHaveLength(2);
  });
});
