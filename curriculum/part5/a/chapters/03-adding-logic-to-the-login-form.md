---
source: https://fullstackopen.com/en/part5/login_in_frontend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Adding Logic to the Login Form

Logging in is done by sending an HTTP POST request to the server address _api/login_. Let's separate the code responsible for this request into its own module, to file _services/login.js_.

We'll use _async/await_ syntax instead of promises for the HTTP request:

```js
import axios from "axios";
const baseUrl = "/api/login";

const login = async (credentials) => {
  const response = await axios.post(baseUrl, credentials);
  return response.data;
};

export default { login };
```

The method for handling the login can be implemented as follows:

```js
import loginService from "./services/login"; // +

const App = () => {
  // ...
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null); // +

  // ...

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const user = await loginService.login({ username, password });
      setUser(user);
      setUsername("");
      setPassword("");
    } catch {
      setErrorMessage("wrong credentials");
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    }
  }; // +

  // ...
};
```

If the login is successful, the form fields are emptied _and_ the server response (including a _token_ and the user details) is saved to the _user_ field of the application's state.

If the login fails or running the function _loginService.login_ results in an error, the user is notified.
