import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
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
    const likesElement = screen.queryByText("likes 0");

    expect(defaultBlogElement).toBeInTheDocument();
    expect(urlElement).toBeNull();
    expect(likesElement).toBeNull();
  });
});
