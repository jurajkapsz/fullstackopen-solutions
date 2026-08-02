---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# UI libraries

In Part 2, we already looked at two ways to add styles: the old-school [single CSS](https://fullstackopen.com/en/part2/adding_styles_to_react_app) file and [inline styles](https://fullstackopen.com/en/part2/adding_styles_to_react_app#inline-styles). In this section, we'll look at a few more ways.

One approach to defining an app's styles is to use a "UI framework," or, in other words, a UI style library.

The first UI framework to gain widespread popularity was [Bootstrap](https://getbootstrap.com/), developed by Twitter. During the past handful of years, UI frameworks have been popping up like mushrooms after rain. The selection is so vast that it's not even worth trying to make an exhaustive list here.

Many UI frameworks include predefined themes for web applications as well as "components", such as buttons, menus, and tables. The term "component" is written in quotes above because it does not quite refer to the same thing as a React component. Most often, UI frameworks are used by including the framework's CSS style sheets and JavaScript code in the application.

Many UI frameworks have been adapted into React-friendly versions, where the "components" defined by the UI framework have been converted into React components. For example, there are a couple of React versions of Bootstrap, the most popular of which is [React-Bootstrap](https://react-bootstrap.github.io/).

Instead of Bootstrap, let's next look at what is perhaps the most popular UI framework right now: the React library [MaterialUI](https://mui.com/), which implements Google's [Material Design](https://material.io/) design language.

Let us install the library:

```bash
npm install @mui/material @emotion/react @emotion/styled
```

When using MaterialUI, the entire app's content is usually rendered inside the [Container](https://material-ui.com/components/container/) component:

```jsx
import { Container } from "@mui/material";

const App = () => {
  // ...
  return <Container>// ...</Container>;
};
```

## Table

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

## Form

Next, let's improve the view for creating a new note _NoteForm_ using the [TextField](https://mui.com/components/text-fields/) and [Button](https://mui.com/api/button/) components:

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

## Notifications

Let's improve the app's notification component using MaterialUI's [Alert](https://mui.com/components/alert/) component:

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

## Navigation Menu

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

This does provide a working solution, but its appearance isn't the best possible:

![fullstack content](https://fullstackopen.com/static/2979158deece16be23796cedd29287d2/5a190/u15.png)

By browsing the [documentation](https://mui.com/material-ui/guides/composition/#%20routing-libraries), you'll find a better way: the [component prop](https://mui.com/material-ui/guides/composition/#component-prop), which allows you to change how the root element of a MaterialUI component is rendered.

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

However, we notice that when the mouse is moved over the navigation bar, the hover indicator is too subtle. Let's fix this by defining a slightly better background color for these situations:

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
