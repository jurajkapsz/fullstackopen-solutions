import { useState } from "react";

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
    if (window.confirm(`Delete ${blog.title} blog?`)) {
      await handleRemove(blog);
    }
  };

  return (
    <article>
      <h1>
        {blog.author}: {blog.title}
      </h1>

      <p>
        <a href={blog.url}>{blog.url}</a>
        <br />
        likes {blog.likes}{" "}
        {loggedInUserId && (
          <button onClick={like} disabled={disableLike}>
            Like
          </button>
        )}
        <br />
        Added by {blog.user.name}
      </p>
      {isOwnerLoggedIn && (
        <div>
          <button onClick={removeBlog}>Remove</button>
        </div>
      )}
    </article>
  );
};

export default Blog;
