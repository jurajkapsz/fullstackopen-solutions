import { useState } from "react";

const Login = ({ onSubmit }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (typeof onSubmit === "function") onSubmit(username, password);
    setUsername("");
    setPassword("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Username:
            <br />
            <input
              type="text"
              name="username"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Password:
            <br />
            <input
              type="password"
              name="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </label>
        </p>
        <p>
          <button>Login</button>
        </p>
      </form>
    </>
  );
};

export default Login;
