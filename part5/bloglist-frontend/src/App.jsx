import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import Login from "./components/Login";
import blogService from "./services/blogs";
import loginService from "./services/login";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(() => {
    const loggedInUser = window.localStorage.getItem("user");
    return loggedInUser ? JSON.parse(loggedInUser) : null;
  });

  const handleLogin = async (username, password) => {
    try {
      const loggedInUser = await loginService.login({ username, password });
      setUser(loggedInUser);
      window.localStorage.setItem("user", JSON.stringify(loggedInUser));
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem("user");
  };

  useEffect(() => {
    async function getBlogPosts() {
      try {
        setBlogs(await blogService.getAll());
      } catch (err) {
        console.error(err.message);
      }
    }

    if (user !== null) getBlogPosts();
  }, [user]);

  if (user === null) {
    return (
      <div>
        <h1>Log in to application</h1>
        <Login onSubmit={handleLogin} />
      </div>
    );
  }

  return (
    <div>
      <h1>Blogs</h1>

      <p>
        {user.name} logged in <button onClick={handleLogout}>Logout</button>
      </p>

      {blogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default App;
