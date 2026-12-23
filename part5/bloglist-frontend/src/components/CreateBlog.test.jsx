import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreateBlog from "./CreateBlog";
import { MemoryRouter } from "react-router-dom";

describe("<CreateBlog />", () => {
  test("Calls onSubmit with the entered title, author and url", async () => {
    const blogTitle = "Blog Title";
    const blogAuthor = "Blog Author";
    const blogUrl = "https://www.example.com";
    const handleCreateBlog = vi.fn();
    render(
      <MemoryRouter>
        <CreateBlog onSubmit={handleCreateBlog} isUserLoggedIn={true} />
      </MemoryRouter>,
    );

    const user = userEvent.setup();

    const inputTitle = screen.getByLabelText("Title:");
    const inputAuthor = screen.getByLabelText("Author:");
    const inputUrl = screen.getByLabelText("URL:");
    const createButton = screen.getByText("Create");

    await user.type(inputTitle, blogTitle);
    await user.type(inputAuthor, blogAuthor);
    await user.type(inputUrl, blogUrl);
    await user.click(createButton);

    expect(handleCreateBlog.mock.calls).toHaveLength(1);
    expect(handleCreateBlog.mock.calls[0][0]).toEqual({
      title: blogTitle,
      author: blogAuthor,
      url: blogUrl,
    });
  });
});
