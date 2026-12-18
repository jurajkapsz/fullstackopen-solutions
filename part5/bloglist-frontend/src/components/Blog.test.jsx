import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Blog from "./Blog";

describe("<Blog />", () => {
  test("Renders only title and author by default", () => {
    const blog = {
      title: "Test Blog Title",
      author: "Test Blog Author",
      url: "https://blog.example.com",
      likes: 0,
    };

    render(<Blog blog={blog} />);

    const defaultBlogElement = screen.getByText(
      `${blog.title} by ${blog.author}`,
    );
    const urlElement = screen.queryByText("https://blog.example.com");
    const likesElement = screen.queryByText("likes 0", { exact: false });

    expect(defaultBlogElement).toBeInTheDocument();
    expect(urlElement).toBeNull();
    expect(likesElement).toBeNull();
  });

  test("Displays likes and URL on expanding", async () => {
    const blog = {
      title: "Test Blog Title",
      author: "Test Blog Author",
      url: "https://blog.example.com",
      likes: 0,
      user: {
        name: "Test User",
      },
    };

    render(<Blog blog={blog} />);

    const user = userEvent.setup();
    const toggleViewButton = screen.getByText("view");
    await user.click(toggleViewButton);

    const urlElement = screen.getByText("https://blog.example.com");
    const likesElement = screen.getByText("likes 0", { exact: false });

    expect(urlElement).toBeInTheDocument();
    expect(likesElement).toBeInTheDocument();
  });

  test("Like button allows multiple actions", async () => {
    const blog = {
      title: "Test Blog Title",
      author: "Test Blog Author",
      url: "https://blog.example.com",
      likes: 0,
      user: {
        name: "Test User",
      },
    };

    const handleLike = vi.fn();
    render(<Blog blog={blog} handleLike={handleLike} />);

    const user = userEvent.setup();
    const toggleViewButton = screen.getByText("view");
    await user.click(toggleViewButton);

    const likeButton = screen.getByText("Like");
    await user.click(likeButton);
    await user.click(likeButton);

    expect(handleLike.mock.calls).toHaveLength(2);
  });
});
