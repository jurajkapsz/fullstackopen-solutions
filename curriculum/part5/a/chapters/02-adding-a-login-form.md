---
source: https://fullstackopen.com/en/part5/login_in_frontend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Adding a Login Form

A login form has now been added to the top of the page:

![browser showing user login for notes](https://fullstackopen.com/static/8f7a272bf16d83b5507d0514de35e4a7/5a190/1new.png)

The code of the _App_ component now looks as follows:

```jsx
const App = () => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [showAll, setShowAll] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [username, setUsername] = useState(""); // +
  const [password, setPassword] = useState(""); // +

  useEffect(() => {
    noteService.getAll().then((initialNotes) => {
      setNotes(initialNotes);
    });
  }, []);

  // ...

  const handleLogin = (event) => {
    event.preventDefault();
    console.log("logging in with", username, password);
  }; // +

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input
              type="text"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            password
            <input
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
      // ...
    </div>
  );
};

export default App;
```

The current application code can be found on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-1), in the branch _part5-1_. If you clone the repo, don't forget to run _npm install_ before attempting to run the frontend.

The frontend will not display any notes if it's not connected to the backend. You can start the backend with _npm run dev_ in its folder from Part 4. This will run the backend on port 3001. While that is active, in a separate terminal window you can start the frontend with _npm run dev_, and now you can see the notes that are saved in your MongoDB database from Part 4.

Keep this in mind from now on.

The login form is handled the same way we handled forms in
[part 2](https://fullstackopen.com/en/part2/forms). The app state has fields for _username_ and _password_ to store the data from the form. The form fields have event handlers, which synchronize changes in the field to the state of the _App_ component. The event handlers are simple: An object is given to them as a parameter, and they destructure the field _target_ from the object and save its value to the state.

```js
({ target }) => setUsername(target.value);
```

The method _handleLogin_, which is responsible for handling the data in the form, is yet to be implemented.
