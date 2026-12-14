import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import Login from "./components/Login";
import blogService from "./services/blogs";
import loginService from "./services/login";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);

  const handleLogin = async (username, password) => {
    try {
      setUser(await loginService.login({ username, password }));
    } catch (err) {
      console.error(err.message);
    }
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

      <p>{user.name} logged in</p>

      {blogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}
    </div>
  );
};

export default App;
