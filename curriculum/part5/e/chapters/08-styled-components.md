---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Styled Components

In addition to what we've already seen, there are [other ways](https://blog.bitsrc.io/5-ways-to-style-react-components-in-2019-30f1ccc2b5b) to apply styles to a React app.

The [styled-components](https://www.styled-components.com/) library, which utilizes ES6's [tagged template literal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) syntax, offers an interesting approach to defining styles.

Let us [install](https://styled-components.com/docs/basics#installation) styled-components and use it to make a few stylistic changes to the note-taking app (the version before installing MaterialUI). First, let's create two style definitions for the components we'll be using:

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

The syntax for defining styles is quite interesting, as CSS definitions are placed inside backtick quotes. This is the ES6's [tagged template literal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) syntax.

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

Let's define the following components for adding styles, all of which are enhanced versions of the _div_ elements:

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
