import { useState } from "react";
import styles from "./Blog.module.css";

const Blog = ({ blog, handleLike, handleRemove, isOwnerLoggedIn }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [disableLike, setDisableLike] = useState(false);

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
    <article className={styles.article}>
      <header>
        {blog.title} by {blog.author}{" "}
        <button onClick={() => setIsExpanded((prev) => !prev)}>
          {isExpanded ? "hide" : "view"}
        </button>
      </header>
      {isExpanded && (
        <>
          <p>
            <a href={blog.url}>{blog.url}</a>
            <br />
            likes {blog.likes}{" "}
            <button onClick={like} disabled={disableLike}>
              Like
            </button>
            <br />
            {blog.user.name}
          </p>
          {isOwnerLoggedIn && (
            <div>
              <button onClick={removeBlog}>Remove</button>
            </div>
          )}
        </>
      )}
    </article>
  );
};

export default Blog;
