---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# React Router, UI frameworks

Our app's user interface is currently quite basic:

![fullstack content](https://fullstackopen.com/static/53f508c86f1c63f33ff66bc095dd84c9/5a190/u1.png)

We want to change that. Let's start with the app's navigation structure.

It is very common for web apps to have a navigation bar that allows users to switch between different views within the app. Our note-taking app could include a home page:

![fullstack content](https://fullstackopen.com/static/49d29e31757f3495aec34c7c934154ef/5a190/u6.png)

and a separate page for viewing notes:

![fullstack content](https://fullstackopen.com/static/37befe2014a595517dbff8088cd3d4f5/5a190/u7.png)

as well as a page for creating notes:

![fullstack content](https://fullstackopen.com/static/413aba82076132e28bf917dadba437e2/5a190/u8.png)

[In an old-school web application](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#traditional-web-applications), switching between pages displayed by the application involved the browser sending a new HTTP GET request to the server and then rendering the HTML code returned by the server, which corresponded to the new view.

In single-page applications, however, you are actually on the same page the entire time, and JavaScript code executed in the browser creates the illusion of different "pages." If HTTP requests are made when changing views, they are used solely to fetch JSON-formatted data that may be required to display the new view.

An application with a navigation bar and multiple views would be easy to implement with React, for example, by having the application state _page_ remember which page the user is on, and rendering the correct view based on this:

```jsx
const App = () => {
  const [page, setPage] = useState("home");

  const toPage = (page) => (event) => {
    event.preventDefault();
    setPage(page);
  };

  const content = () => {
    if (page === "home") {
      return <Home />;
    } else if (page === "notes") {
      return <Notes />;
    } else if (page === "users") {
      return <Users />;
    }
  };

  return (
    <div>
      <div>
        <a href="" onClick={toPage("home")}>
          home
        </a>
        <a href="" onClick={toPage("notes")}>
          notes
        </a>
        <a href="" onClick={toPage("users")}>
          users
        </a>
      </div>

      {content()}
    </div>
  );
};
```

However, this method is not optimal: the website’s URL remains the same even when you’re on a different view. Each view should have its own URL, though, so that users can, for example, bookmark pages. Furthermore, the browser’s back button does not work logically if the pages do not have their own addresses; that is, clicking the back button does not take you to the previously viewed view of the application but somewhere else entirely.

## React Router

Fortunately, the [React Router](https://reactrouter.com/) library offers an excellent solution for managing navigation in a React application.

Install React Router:

```bash
npm install react-router-dom
```

Create a new component that serves as the application’s main page

```jsx
const Home = () => {
  return (
    <div>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
      velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
      cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
      est laborum.
    </div>
  );
};

export default Home;
```

We’ll extract the app’s previous main view (that was in the component _App_) into its own component, but move the handling of the notes state outside the component:

```js
// list of notes passed as a parameter
const NoteList = ({ notes }) => {
  // content mostly the same as in the App component
  // reference to NoteForm is removed
}; // +
```

The _App_ component now changes as follows

```jsx
import { useState, useEffect } from "react";
import noteService from "./services/notes";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NoteList from "./components/NoteList";
import Home from "./components/Home";
import Footer from "./components/Footer";
import NoteForm from "./components/NoteForm";

const App = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    noteService.getAll().then((initialNotes) => {
      setNotes(initialNotes);
    });
  }, []);

  const addNote = (noteObject) => {
    noteService.create(noteObject).then((returnedNote) => {
      setNotes(notes.concat(returnedNote));
    });
  };

  const padding = {
    padding: 5,
  };

  return (
    <Router>
      <div>
        <Link style={padding} to="/">
          home
        </Link>
        <Link style={padding} to="/notes">
          notes
        </Link>
        <Link style={padding} to="/create">
          new note
        </Link>
      </div>
      <Routes>
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
```

Routing, that is, the conditional rendering of components based on the browser’s _URL_, is enabled by placing components as children of the [Router](https://reactrouter.com/api/declarative-routers/Router) component, i.e., inside _Router_ tags.

First, the application’s navigation bar is defined using the [Link](https://reactrouter.com/api/components/Link) components. The _to_ attribute specifies how the browser’s URL is changed when the link is clicked:

```jsx
<div>
  <Link style={padding} to="/">
    home
  </Link>
  <Link style={padding} to="/notes">
    notes
  </Link>
  <Link style={padding} to="/create">
    new note
  </Link>
</div>
```

Next, the application’s routing is defined using the [Routes](https://reactrouter.com/api/components/Routes) component. Inside the component, we use [Route](https://reactrouter.com/api/components/Route) to define a set of rules and the corresponding renderable components:

```jsx
<Routes>
  <Route path="/notes" element={<NoteList notes={notes} />} />
  <Route path="/create" element={<NoteForm createNote={addNote} />} />
  <Route path="/" element={<Home />} />
</Routes>
```

If you are at the application's root URL, the component _Home_ is rendered:

![fullstack content](https://fullstackopen.com/static/5a4bd7a10bf814e9d65dd8ee53f0a6e6/5a190/u2.png)

When you click "notes" in the navigation bar, the address in the browser's address bar changes to _notes_, and the component _NoteList_ is rendered:

![fullstack content](https://fullstackopen.com/static/82572aeff3dbdf8266c0926a58db75ec/5a190/u3.png)

Similarly, when you click "new note," the URL becomes _create_, and the _NoteForm_ component is rendered.

On a normal web page, changing the address in the browser’s address bar causes the page to reload. However, when using React Router, this does not happen, instead, routing is handled entirely via JavaScript on the frontend.

The Router component we use is [BrowserRouter](https://reactrouter.com/en/main/router-components/browser-router):

```js
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
```

According to the [documentation](https://reactrouter.com/en/main/router-components/browser-router)

> _BrowserRouter_ is a _Router_ that uses the HTML5 history API (pushState, replaceState and the popstate event) to keep your UI in sync with the URL.

_BrowserRouter_ uses the [HTML5 History API](https://css-tricks.com/using-the-html5-history-api/) to allow the URL in the browser's address bar to be used for internal "routing" within a React application, meaning that even if the URL in the address bar changes, the page content is manipulated solely via JavaScript, and the browser does not load new content from the server. However, the browser’s behavior regarding the back and forward functions and bookmarking is intuitive—it works just like on traditional websites.

The current code for the application is available in its entirety on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-10), in the branch _part5-10_.

## Parameterized route

Let’s move the details of a single note to its own view, which can be accessed by clicking the note’s name:

![fullstack content](https://fullstackopen.com/static/72e0e37474156b5d025228afd9ab9da1/5a190/u4.png)

The clickability of the name has been implemented in the _NoteList_ component as follows:

```jsx
import { Link } from "react-router-dom"; // +
const NoteList = ({ notes }) => {
  // ...

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />

      {!user && loginForm()}

      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"}
        </button>
      </div>
      <ul>
        {notesToShow.map((note) => (
          <li key={note.id}>
            <Link to={`/notes/${note.id}`}>{note.content}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
```

So [Link](https://reactrouter.com/api/components/Link) is in use again. For example, clicking the name of a note whose _id_ is 12345 causes the browser’s URL to update to _notes/12345_.

The parameterized URL is defined in the routing within the _App_ component as follows:

```jsx
<Router>
  // ...
  <Routes>
    <Route
      path="/notes/:id"
      element={<Note notes={notes} toggleImportanceOf={toggleImportanceOf} />}
    />
    <Route path="/notes" element={<Notes notes={notes} />} />
    <Route
      path="/users"
      element={user ? <Users /> : <Navigate replace to="/login" />}
    />
    <Route path="/login" element={<Login onLogin={login} />} />
    <Route path="/" element={<Home />} />
  </Routes>
</Router>
```

The route that renders the view for a single note is defined in the "Express style" by marking the path parameter with the notation _:id_ as follows:

```jsx
<Route path="/notes/:id" element={<Note notes={notes} ... />} />
```

When the browser navigates to the unique URL of a note, e.g., _/notes/12345_, the _Note_ component is rendered, which we have now had to modify slightly:

```jsx
import { useParams } from "react-router-dom"; // +

const Note = ({ notes, toggleImportance }) => {
  const id = useParams().id; // +
  const note = notes.find((n) => n.id === id); // +

  const label = note.important ? "make not important" : "make important";

  return (
    <li className="note">
      <span>{note.content}</span>
      <button onClick={() => toggleImportance(id)}>{label}</button>
    </li>
  );
};

export default Note;
```

Unlike before, the _Note_ component now receives _all notes_ via the _notes_ prop, and it can access the unique part of the URL, specifically, the _id_ of the note to be displayed, using the React Router function [useParams](https://reactrouter.com/api/hooks/useParams).

## useNavigate

The backend already supports deleting notes. To implement this, let’s add a button to the individual note page in the app:

![fullstack content](https://fullstackopen.com/static/586bb96506b433fa9e5a87ee666df2d7/5a190/u5.png)

Let’s add a handler to the _App_ component that performs the deletion, and pass it to the _Note_ component:

```jsx
const App = () => {
  const deleteNote = (id) => {
    noteService.remove(id).then(() => {
      setNotes(notes.filter((n) => n.id !== id));
    });
  }; // +

  return (
    // ...
    <Router>
      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              notes={notes}
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote} // +
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
};
```

Component _Note_ changes as follows:

```jsx
import { useParams, useNavigate } from "react-router-dom";

const Note = ({ notes, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate(); // +
  const note = notes.find((n) => n.id === id);

  const label = note.important ? "make not important" : "make important";

  const handleDelete = () => {
    if (window.confirm(`Delete note "${note.content}"?`)) {
      deleteNote(id);
      navigate("/notes");
    }
  }; // +

  return (
    <li className="note">
      <span>{note.content}</span>
      <button onClick={() => toggleImportanceOf(id)}>{label}</button>
      <button onClick={handleDelete}>delete</button>
    </li>
  );
};

export default Note;
```

When a note is deleted, the user is navigated back to the page listing all notes. This is done by calling the function returned by React Router’s [useNavigate](https://reactrouter.com/api/components/Navigate) with the desired URL: _navigate('/notes')_.

Functions [useParams](https://reactrouter.com/api/hooks/useParams) and [useNavigate](https://reactrouter.com/api/components/Navigate) from the React Router library, are both hook functions, just like, for example, the useState and useEffect we’ve used many times. As we recall from Part 1, there are certain [rules](https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps#rules-of-hooks) associated with using hook functions.

Let’s also modify the _NoteForm_ component so that after adding a new note, the user is navigated to the page containing all notes:

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // +

const NoteForm = ({ createNote }) => {
  const [newNote, setNewNote] = useState("");
  const navigate = useNavigate(); // +

  const addNote = (event) => {
    event.preventDefault();
    createNote({
      content: newNote,
      important: true,
    });

    navigate("/notes"); // +
    setNewNote("");
  };

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          placeholder="write note content here"
        />
        <button type="submit">save</button>
      </form>
    </div>
  );
};
```

## Parameterized Route Revisited

There is one slightly annoying issue with the app. The _Note_ component receives _all notes_ as props, even though it only displays the one whose _id_ matches the parameterized part of the URL:

```js
const Note = ({ notes, toggleImportance }) => {
  const id = useParams().id;
  const note = notes.find((n) => n.id === Number(id));
  // ...
};
```

Would it be possible to modify the application so that _Note_ receives only the note to be displayed as a prop:

```jsx
import { useParams, useNavigate } from "react-router-dom";

const Note = ({ note, id, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate();

  // ...

  return (
    <li className="note">
      <span>{note.content}</span>
      <button onClick={() => toggleImportanceOf(id)}>{label}</button>
      <button onClick={handleDelete}>delete</button>
    </li>
  );
};

export default Note;
```

One way is to determine the _id_ of the note to be displayed within the component using React Router's [useMatch](https://reactrouter.com/en/main/hooks/use-match) hook function.

It is not possible to use the _useMatch_ hook in the same component that defines the routable part of the application. Let’s move the _Router_ component outside of _App_:

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <Router>
    <App />
  </Router>,
);
```

Component _App_ becomes:

```jsx
import {
  // ...
  useMatch, // +
} from "react-router-dom";

const App = () => {
  // ...

  const match = useMatch("/notes/:id"); // +
  const note = match ? notes.find((note) => note.id === match.params.id) : null; // +

  return (
    <div>
      <div>
        <Link style={padding} to="/">
          home
        </Link>
        // ...
      </div>

      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              note={note} // +
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote}
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>

      <div>
        <em>Note app, Department of Computer Science 2026</em>
      </div>
    </div>
  );
};
```

Every time the _App_ component is rendered (which, in practice, happens whenever the URL in the browser's address bar changes) the following command is executed

```js
const match = useMatch("/notes/:id");
```

If the URL is in the form _/notes/:id_, i.e., corresponds to the URL of a single note, the variable _match_ is assigned an object that can be used to determine the parameterized part of the path, i.e., the note's _id_. This allows us to retrieve the note to be rendered:

```js
const note = match ? notes.find((note) => note.id === match.params.id) : null;
```

There is still a small bug in our application. If the browser is reloaded on a single note page, an error occurs:

![fullstack content](https://fullstackopen.com/static/586bb96506b433fa9e5a87ee666df2d7/5a190/u5.png)

The problem arises because the page is attempted to be rendered before the notes have been fetched from the backend. We can resolve this issue with conditional rendering:

```jsx
const Note = ({ note, toggleImportanceOf, deleteNote }) => {
  const id = useParams().id;
  const navigate = useNavigate();

  if (!note) {
    return null;
  } // +

  return (
    // ...
  );
};
```

The app has one more annoying feature: the login logic is still all on the page that lists the notes. However, we’ll leave the functionality in this somewhat incomplete state for now.

The current code for the app is available in its entirety on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-11), in the _part5-11_ branch.

## Exercises 5.24–5.28.

### 5.24: routed blogs, step1

Add React Router to the blogs application so that clicking the links in the navigation bar allows you to control which view is displayed.

At the root of the application, i.e., the path _/_, a list of all blogs is displayed:

![fullstack content](https://fullstackopen.com/static/09c12c438413d9e05bfd9e4bee2c84b9/5a190/l1.png)

The path _/login_ allows users to log in

![fullstack content](https://fullstackopen.com/static/a9fabdd6738643b684137bb26348303d/5a190/l2.png)

If the user is logged in, a logout button appears in the navigation bar:

![fullstack content](https://fullstackopen.com/static/47c6b7d5b0f63799b0373614965ae441/5a190/l3.png)

After logging in and out, the user should be directed to the page that lists all blogs.

At this stage, you don’t need to worry about creating blogs yet.

### 5.25: routed blogs, step2

Implement a view in the application that displays information for a single blog post:

![fullstack content](https://fullstackopen.com/static/475e9e16df6f06a765d788613f64c042/5a190/l5.png)

Users navigate to the single blog post view from the blog list:

![fullstack content](https://fullstackopen.com/static/a9801a9bc4229b448fa3c08dea2486f6/5a190/l4.png)

Make sure that the "Like" feature for blogs still works! Also modify the functionality so that only logged-in users can "Like" a blog.

### 5.26: routed blogs, step3

Create a new view for creating a new blog, which logged-in users can access via the navigation:

![fullstack content](https://fullstackopen.com/static/e93ca3eba3730bca5e341905e1dd8fd1/5a190/l6.png)

Adding a new blog and deleting an existing blog should redirect the user to the all blogs view

### 5.27: routed blogs, step4

The app’s usability and appearance are now better than before. Unfortunately, some of the tests have broken.

Now modify the tests for the single blog view created in Vitest as follows

- Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed

- Authenticated users who are not the blog’s creator are shown only the like button

- The blog’s creator is also shown the delete button

### 5.28: routed blogs, step5

Next up is fixing the end-to-end tests created with Playwright. The tests we wrote earlier are completely broken, and we’ll have to make major changes to them.

Create tests for the following scenarios:

- Login succeeds with the correct username/password combination

- Login fails if the username/password is incorrect

- A logged-in user can create a blog

- A logged-in user can like blogs

- A logged-in user can delete a blog

So, sorting blogs by likes is not being tested right now.

## UI libraries

In Part 2, we already looked at two ways to add styles: the old-school [single CSS](https://fullstackopen.com/en/part2/adding_styles_to_react_app) file and [inline styles](https://fullstackopen.com/en/part2/adding_styles_to_react_app#inline-styles). In this section, we’ll look at a few more ways.

One approach to defining an app’s styles is to use a “UI framework,” or, in other words, a UI style library.

The first UI framework to gain widespread popularity was [Bootstrap](https://getbootstrap.com/), developed by Twitter. During the past handful of years, UI frameworks have been popping up like mushrooms after rain. The selection is so vast that it’s not even worth trying to make an exhaustive list here.

Many UI frameworks include predefined themes for web applications as well as "components", such as buttons, menus, and tables. The term "component" is written in quotes above because it does not quite refer to the same thing as a React component. Most often, UI frameworks are used by including the framework’s CSS style sheets and JavaScript code in the application.

Many UI frameworks have been adapted into React-friendly versions, where the "components" defined by the UI framework have been converted into React components. For example, there are a couple of React versions of Bootstrap, the most popular of which is [React-Bootstrap](https://react-bootstrap.github.io/).

Instead of Bootstrap, let’s next look at what is perhaps the most popular UI framework right now: the React library [MaterialUI](https://mui.com/), which implements Google’s [Material Design](https://material.io/) design language.

Let us install the library:

```bash
npm install @mui/material @emotion/react @emotion/styled
```

When using MaterialUI, the entire app’s content is usually rendered inside the [Container](https://material-ui.com/components/container/) component:

```jsx
import { Container } from "@mui/material";

const App = () => {
  // ...
  return <Container>// ...</Container>;
};
```

### Table

Let's start with the _NoteList_ component and render the list of notes as a [table](https://mui.com/material-ui/react-table/#simple-table), which also displays the user who created each note:

```jsx
import { useState, useEffect } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

//...

const NoteList = ({ notes }) => {
  // ...

  return (
    <div>
      // ...
      <h2>Notes</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>content</TableCell>
              <TableCell>user</TableCell>
              <TableCell>important</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {notes.map((note) => (
              <TableRow key={note.id}>
                <TableCell>
                  <Link to={`/notes/${note.id}`}>{note.content}</Link>
                </TableCell>
                <TableCell>{note.user.name}</TableCell>
                <TableCell>{note.important ? "yes" : ""}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default NoteList;
```

The table looks like this:

![fullstack content](https://fullstackopen.com/static/5bd45af3f94f9c913e86c071211bafe8/5a190/u10.png)

### Form

Next, let’s improve the view for creating a new note _NoteForm_ using the [TextField](https://mui.com/components/text-fields/) and [Button](https://mui.com/api/button/) components:

```jsx
import { TextField, Button } from "@mui/material";

// ...

const NoteForm = ({ createNote }) => {
  // ...

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <TextField
          label="note content"
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
        />
        <div>
          <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
            save
          </Button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
```

The result is elegant:

![fullstack content](https://fullstackopen.com/static/bf49f791a37210df145fe952c6bf5d6b/5a190/u11.png)

### Notifications

Let’s improve the app’s notification component using MaterialUI’s [Alert](https://mui.com/components/alert/) component:

```jsx
import { Alert } from "@mui/material";

const Notification = ({ notification }) => {
  if (notification === null) {
    return null;
  }

  return (
    <Alert
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={notification.type}
    >
      {notification.text}
    </Alert>
  );
};

export default Notification;
```

Move the notification component and its state management to the _App_ component:

```jsx
const App = () => {
  const [notes, setNotes] = useState([]);
  const [notification, setNotification] = useState(null); // +
  // ...

  const addNote = (noteObject) => {
    noteService.create(noteObject).then((returnedNote) => {
      setNotes(notes.concat(returnedNote));
      setNotification({
        text: `Note '${returnedNote.content}' added!`,
        type: "success",
      }); // +
      setTimeout(() => {
        setNotification(null);
      }, 5000);
    });
  };

  return (
    <Container>
      <div>
        <Link style={padding} to="/">
          home
        </Link>
        <Link style={padding} to="/notes">
          notes
        </Link>
        <Link style={padding} to="/create">
          new note
        </Link>
      </div>

      <Notification notification={notification} />
      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              note={note}
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote}
            />
          }
        />
        <Route
          path="/notes"
          element={<NoteList notes={notes} setNotification={setNotification} />}
        />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer />
    </Container>
  );
};
```

Alert has a sleek design:

![fullstack content](https://fullstackopen.com/static/993765434743dbe084555f59c001eda1/5a190/u12.png)

### Navigation Menu

The navigation menu is implemented using the [AppBar](https://mui.com/components/app-bar/) component.

If we apply the example from the documentation directly

```jsx
<AppBar position="static">
  <Toolbar>
    <Button color="inherit">
      <Link to="/">home</Link>
    </Button>
    <Button color="inherit">
      <Link to="/notes">notes</Link>
    </Button>
    <Button color="inherit">
      <Link to="/create">new note</Link>
    </Button>
  </Toolbar>
</AppBar>
```

This does provide a working solution, but its appearance isn’t the best possible:

![fullstack content](https://fullstackopen.com/static/2979158deece16be23796cedd29287d2/5a190/u15.png)

By browsing the [documentation](https://mui.com/material-ui/guides/composition/#%20routing-libraries), you’ll find a better way: the [component prop](https://mui.com/material-ui/guides/composition/#component-prop), which allows you to change how the root element of a MaterialUI component is rendered.

By defining

```jsx
<Button color="inherit" component={Link} to="/">
  home
</Button>
```

The _Button_ component is rendered such that its root component is the _Link_ component from the _react-router-dom_ library, to which the _to_ prop, which specifies the path, is passed.

The complete code for the navigation bar is as follows

```jsx
<AppBar position="static">
  <Toolbar>
    <Button color="inherit" component={Link} to="/">
      home
    </Button>
    <Button color="inherit" component={Link} to="/notes">
      notes
    </Button>
    <Button color="inherit" component={Link} to="/create">
      new note
    </Button>
  </Toolbar>
</AppBar>
```

and the result looks just as we want:

![fullstack content](https://fullstackopen.com/static/d463048fbbf7c51f804519bfcb186ccb/5a190/u16.png)

However, we notice that when the mouse is moved over the navigation bar, the hover indicator is too subtle. Let’s fix this by defining a slightly better background color for these situations:

```jsx
const style = {
  "&:hover": {
    bgcolor: "rgba(255,255,255,0.3)",
  },
};

return (
  <Container>
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={style}>
          home
        </Button>
        <Button color="inherit" component={Link} to="/notes" sx={style}>
          notes
        </Button>
        <Button color="inherit" component={Link} to="/create" sx={style}>
          new note
        </Button>
      </Toolbar>
    </AppBar>
  </Container>
);
```

We're finally satisfied:

![fullstack content](https://fullstackopen.com/static/dee38980eebccdb6f3bb5bf841a7cf50/5a190/u17.png)

The current code for the app is available in its entirety on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-12), in the _part5-12_ branch.

## Styled Components

In addition to what we’ve already seen, there are [other ways](https://blog.bitsrc.io/5-ways-to-style-react-components-in-2019-30f1ccc2b5b) to apply styles to a React app.

The [styled-components](https://www.styled-components.com/) library, which utilizes ES6’s [tagged template literal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) syntax, offers an interesting approach to defining styles.

Let us [install](https://styled-components.com/docs/basics#installation) styled-components and use it to make a few stylistic changes to the note-taking app (the version before installing MaterialUI). First, let’s create two style definitions for the components we’ll be using:

```js
import styled from "styled-components";

const Button = styled.button`
  background: Bisque;
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid Chocolate;
  border-radius: 3px;
`;

const Input = styled.input`
  margin: 0.25em;
  width: 300px;
`;
```

The code creates versions of the HTML elements _button_ and _input_ that are styled, and assigns them to the variables _Button_ and _Input_.

The syntax for defining styles is quite interesting, as CSS definitions are placed inside backtick quotes. This is the ES6’s [tagged template literal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) syntax.

The defined components function like normal _button_ and _input_ elements, and are used in the application in the usual way:

```jsx
const NoteForm = ({ createNote }) => {
  // ...

  return (
    <div>
      <h2>Create a new note</h2>

      <form onSubmit={addNote}>
        <Input>          value={newNote}
          onChange={event => setNewNote(event.target.value)}
          placeholder="write note content here"
        />
        <Button type="submit">save</Button>      </form>
    </div>
  )
}
```

The form now looks like this:

![fullstack content](https://fullstackopen.com/static/80b632626bdf9435cbb2453d6afda963/5a190/u20.png)

Let’s define the following components for adding styles, all of which are enhanced versions of the _div_ elements:

```js
const Page = styled.div`
  padding: 1em;
  background: papayawhip;
`;

const Navigation = styled.div`
  background: BurlyWood;
  padding: 1em;
`;

const Footer = styled.div`
  background: Chocolate;
  padding: 1em;
  margin-top: 1em;
`;
```

The new components can now be used in the application:

```jsx
const App = () => {
  // ...

  return (
    <Page>
      <Navigation>
        <Link style={padding} to="/">
          home
        </Link>
        <Link style={padding} to="/notes">
          notes
        </Link>
        <Link style={padding} to="/create">
          new note
        </Link>
      </Navigation>
      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              note={note}
              toggleImportanceOf={toggleImportanceOf}
              deleteNote={deleteNote}
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route path="/create" element={<NoteForm createNote={addNote} />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer>
        Note app, Department of Computer Science, University of Helsinki 2026
      </Footer>
    </Page>
  );
};
```

The final result is as follows:

![fullstack content](https://fullstackopen.com/static/3ba1bf67492548f6d726a37c1f42b580/5a190/u21.png)

Styled-Components has been steadily gaining popularity lately, and it currently seems that many people consider it the best way to define styles for React applications.

## Exercises 5.29–5.31

Next, improve the styles of the blog app using either MaterialUI or Styled Components.

### 5.29: styled blogs, step 1

Add styles to the application’s forms.

Your solution might look something like this. Login form:

![fullstack content](https://fullstackopen.com/static/173ea24029e22354e1a619bc5deb00cf/5a190/l10.png)

Creating a new blog:

![fullstack content](https://fullstackopen.com/static/dba732efe3e232ff5427cd0fcb27abc4/5a190/l11.png)

### 5.30: styled blogs, step2

Now style the app's navigation bar and the component that displays notifications. The result might look something like this:

![fullstack content](https://fullstackopen.com/static/4f9c284905af0714ef2e82db7d7f58ea/5a190/l12.png)

### 5.31: styled blogs, step 3

Customize the appearance of the single blog display component as you see fit. Here is an example:

![fullstack content](https://fullstackopen.com/static/370ca38d49065cab0f29cc2f8f765233/5a190/l14.png)

This was the last exercise of the section and it's time to push the code to GitHub and mark the completed exercises in the [exercise submission system](https://studies.cs.helsinki.fi/stats/courses/fullstackopen).
