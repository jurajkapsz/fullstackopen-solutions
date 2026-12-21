import { Link } from "react-router-dom";

const Blogs = ({ blogs }) => {
  return (
    <>
      <h1>Blogs</h1>

      {blogs.length > 0 && (
        <ul>
          {[...blogs]
            .sort((a, b) => b.likes - a.likes)
            .map((blog) => (
              <li key={blog.id}>
                <Link to={`/blogs/${blog.id}`}>
                  {blog.title} by {blog.author}
                </Link>
              </li>
            ))}
        </ul>
      )}
    </>
  );
};

export default Blogs;
