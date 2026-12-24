import { useState } from "react";
import { BlogDetail } from "../styles/blog";
import { Button } from "../styles/shared";

const Blog = ({ blog, handleLike, handleRemove, loggedInUserId }) => {
  const [disableLike, setDisableLike] = useState(false);

  if (!blog) {
    return <h1>Blog not found</h1>;
  }

  const isOwnerLoggedIn = loggedInUserId && loggedInUserId === blog.user.id;

  const like = async () => {
    setDisableLike(true);
    await handleLike(blog);
    setDisableLike(false);
  };

  const removeBlog = async () => {
    if (window.confirm(`Delete ${blog.title}?`)) {
      await handleRemove(blog);
    }
  };

  return (
    <BlogDetail>
      <header>
        <h1>{blog.title}</h1>
        <p>by {blog.author}</p>
      </header>

      <p>
        Website: <a href={blog.url}>{blog.url}</a>
      </p>
      <p>Added by {blog.user.name}</p>
      <footer>
        <div>
          <strong>{blog.likes} likes</strong>
        </div>
        <div>
          {loggedInUserId && (
            <Button
              onClick={like}
              disabled={disableLike}
              $style={{ invert: true, color: "info" }}
            >
              Like
            </Button>
          )}
        </div>
        {isOwnerLoggedIn && (
          <div>
            <Button
              onClick={removeBlog}
              $style={{ invert: true, color: "alert" }}
            >
              Remove
            </Button>
          </div>
        )}
      </footer>
    </BlogDetail>
  );
};

export default Blog;
