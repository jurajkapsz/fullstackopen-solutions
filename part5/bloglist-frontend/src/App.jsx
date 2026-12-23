import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useMatch,
  Navigate,
} from "react-router-dom";
import Login from "./components/Login";
import Blogs from "./components/Blogs";
import Blog from "./components/Blog";
import CreateBlog from "./components/CreateBlog";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";
import { PageLayout, PageHeader, PageLogo, PageContent } from "./styles/layout";

const App = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(() => {
    const loggedInUser = window.localStorage.getItem("user");
    return loggedInUser ? JSON.parse(loggedInUser) : null;
  });
  const [message, setMessage] = useState(null);

  const matchBlog = useMatch("/blogs/:id");
  const blog = matchBlog
    ? blogs.find((blog) => blog.id === matchBlog.params.id)
    : null;

  const handleLogin = async (username, password) => {
    try {
      const loggedInUser = await loginService.login({ username, password });
      setUser(loggedInUser);
      setMessage({
        text: `${loggedInUser.name} logged in`,
        status: "success",
      });
      window.localStorage.setItem("user", JSON.stringify(loggedInUser));
      navigate("/");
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
    setMessage({
      text: "Logout successful",
      status: "info",
    });
    navigate("/");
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
      await blogService.remove(blog, user.token);
      setBlogs((prev) => [...prev].filter(({ id }) => id !== blog.id));
      setMessage({
        text: `'${blog.title}' blog was deleted`,
        status: "success",
      });
      navigate("/");
    } catch (err) {
      setMessage({
        text: `Failed to delete blog: ${err.message}`,
        status: "error",
      });
    }
  };

  const handleCreateBlog = async (newBlogData) => {
    try {
      const newBlog = await blogService.create(newBlogData, user.token);
      setBlogs((blogs) => [...blogs, newBlog]);
      setMessage({
        text: `'${newBlog.title}' blog added`,
        status: "success",
      });
      return true;
    } catch (err) {
      setMessage({
        text: `Error creating new blog: ${err.message}`,
        status: "error",
      });
      return false;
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

    getBlogPosts();
  }, []);

  return (
    <PageLayout>
      <PageHeader>
        <PageLogo>
          <strong>Blog App</strong>
        </PageLogo>
        <nav>
          <ul>
            <li>
              <Link to="/">Blogs</Link>
            </li>
            {user && (
              <li>
                <Link to="/create">New Blog</Link>
              </li>
            )}
            <li>
              {user ? (
                <button onClick={handleLogout}>Logout</button>
              ) : (
                <Link to="/login">Login</Link>
              )}
            </li>
          </ul>
        </nav>
      </PageHeader>

      <Notification message={message} />

      <PageContent>
        <Routes>
          <Route path="/login" element={<Login onSubmit={handleLogin} />} />
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blog={blog}
                handleLike={handleLike}
                handleRemove={handleRemove}
                loggedInUserId={user && user.id}
              />
            }
          />
          <Route path="/blogs" element={<Navigate to="/" replace />} />
          <Route
            path="/create"
            element={
              user ? (
                <CreateBlog onSubmit={handleCreateBlog} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/"
            element={
              <Blogs
                blogs={blogs}
                handleLike={handleLike}
                handleRemove={handleRemove}
                user={user}
              />
            }
          />
        </Routes>
      </PageContent>
    </PageLayout>
  );
};

export default App;
