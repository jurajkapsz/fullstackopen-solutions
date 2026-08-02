---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# React Router

Fortunately, the [React Router](https://reactrouter.com/) library offers an excellent solution for managing navigation in a React application.

Install React Router:

```bash
npm install react-router-dom
```

Create a new component that serves as the application's main page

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

We'll extract the app's previous main view (that was in the component _App_) into its own component, but move the handling of the notes state outside the component:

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

Routing, that is, the conditional rendering of components based on the browser's _URL_, is enabled by placing components as children of the [Router](https://reactrouter.com/api/declarative-routers/Router) component, i.e., inside _Router_ tags.

First, the application's navigation bar is defined using the [Link](https://reactrouter.com/api/components/Link) components. The _to_ attribute specifies how the browser's URL is changed when the link is clicked:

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

Next, the application's routing is defined using the [Routes](https://reactrouter.com/api/components/Routes) component. Inside the component, we use [Route](https://reactrouter.com/api/components/Route) to define a set of rules and the corresponding renderable components:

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

On a normal web page, changing the address in the browser's address bar causes the page to reload. However, when using React Router, this does not happen, instead, routing is handled entirely via JavaScript on the frontend.

The Router component we use is [BrowserRouter](https://reactrouter.com/en/main/router-components/browser-router):

```js
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
```

According to the [documentation](https://reactrouter.com/en/main/router-components/browser-router)

> _BrowserRouter_ is a _Router_ that uses the HTML5 history API (pushState, replaceState and the popstate event) to keep your UI in sync with the URL.

_BrowserRouter_ uses the [HTML5 History API](https://css-tricks.com/using-the-html5-history-api/) to allow the URL in the browser's address bar to be used for internal "routing" within a React application, meaning that even if the URL in the address bar changes, the page content is manipulated solely via JavaScript, and the browser does not load new content from the server. However, the browser's behavior regarding the back and forward functions and bookmarking is intuitive—it works just like on traditional websites.

The current code for the application is available in its entirety on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-10), in the branch _part5-10_.
