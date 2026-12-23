import { useState } from "react";
import { Input, Button } from "../styles/shared";

const Login = ({ onSubmit }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(username, password);
    setUsername("");
    setPassword("");
  };

  return (
    <>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Username:
            <br />
            <Input
              type="text"
              name="username"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Password:
            <br />
            <Input
              type="password"
              name="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              required
            />
          </label>
        </p>
        <p>
          <Button>Login</Button>
        </p>
      </form>
    </>
  );
};

export default Login;
