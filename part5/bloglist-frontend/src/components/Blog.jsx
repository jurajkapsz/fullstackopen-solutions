import { useState } from "react";
import styles from "./Blog.module.css";

const Blog = ({ blog, handleLike }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [disableLike, setDisableLike] = useState(false);

  const like = async () => {
    setDisableLike(true);
    await handleLike(blog);
    setDisableLike(false);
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
      )}
    </article>
  );
};

export default Blog;
