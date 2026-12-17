import { useState, useEffect, useRef } from "react";
import Blog from "./components/Blog";
import CreateBlog from "./components/CreateBlog";
import Login from "./components/Login";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";
import Toggle from "./components/Toggle";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(() => {
    const loggedInUser = window.localStorage.getItem("user");
    return loggedInUser ? JSON.parse(loggedInUser) : null;
  });
  const [message, setMessage] = useState(null);
  const createBlogRef = useRef();

  const handleLogin = async (username, password) => {
    try {
      const loggedInUser = await loginService.login({ username, password });
      setUser(loggedInUser);
      setMessage({
        text: `${loggedInUser.name} logged-in`,
        status: "success",
      });
      window.localStorage.setItem("user", JSON.stringify(loggedInUser));
    } catch (err) {
      const text =
        err.response?.status === 401
          ? "Invalid username or password"
          : "Internal Server Error";
      setMessage({
        text,
        status: "error",
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem("user");
  };

  const handleCreateBlog = async (newBlogData) => {
    try {
      const newBlog = await blogService.create(newBlogData, user.token);
      setBlogs((blogs) => [...blogs, newBlog]);
      setMessage({
        text: `New blog ${newBlog.title} added`,
        status: "success",
      });
      if (createBlogRef.current) createBlogRef.current.toggleVisibility();
      return true;
    } catch (err) {
      setMessage({
        text: `Error creating new blog post: ${err.message}`,
        status: "error",
      });
      return false;
    }
  };

  const handleLike = async (blogData) => {
    try {
      const updatedBlog = await blogService.like(blogData, user.token);

      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === updatedBlog.id
            ? { ...blog, likes: updatedBlog.likes }
            : blog,
        ),
      );

      setMessage({
        text: `${updatedBlog.title} was liked`,
        status: "success",
      });
    } catch (err) {
      setMessage({
        text: `Blog post like failed: ${err.message}`,
        status: "error",
      });
    }
  };

  const handleRemove = async (blog) => {
    try {
      const result = await blogService.remove(blog, user.token);
      if (result !== null) {
        setBlogs((prev) => [...prev].filter(({ id }) => id !== blog.id));
        setMessage({
          text: `Blog ${blog.title} was deleted`,
          status: "success",
        });
      }
    } catch (err) {
      setMessage({
        text: `Failed to delete blog: ${err.message}`,
        status: "error",
      });
    }
  };

  useEffect(() => {
    if (message === null) return;

    const timer = setTimeout(() => {
      setMessage(null);
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [message]);

  useEffect(() => {
    async function getBlogPosts() {
      try {
        setBlogs(await blogService.getAll());
      } catch (err) {
        setMessage({
          text: `Error loading blog posts: ${err.message}`,
          status: "error",
        });
      }
    }

    if (user !== null) getBlogPosts();
  }, [user]);

  if (user === null) {
    return (
      <div>
        <Notification message={message} />
        <h1>Log in to application</h1>
        <Login onSubmit={handleLogin} />
      </div>
    );
  }

  return (
    <div>
      <Notification message={message} />
      <h1>Blogs</h1>

      <p>
        {user.name} logged in <button onClick={handleLogout}>Logout</button>
      </p>

      <Toggle buttonLabel="Create New Blog" ref={createBlogRef}>
        <CreateBlog onSubmit={handleCreateBlog} />
      </Toggle>

      {[...blogs]
        .sort((a, b) => b.likes - a.likes)
        .map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            handleLike={handleLike}
            handleRemove={handleRemove}
            isOwnerLoggedIn={user.id && user.id === blog.user.id}
          />
        ))}
    </div>
  );
};

export default App;
