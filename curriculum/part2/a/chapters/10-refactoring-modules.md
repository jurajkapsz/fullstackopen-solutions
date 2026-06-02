---
source: https://fullstackopen.com/en/part2/rendering_a_collection_modules
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Refactoring Modules

Let's tidy the code up a bit. We are only interested in the field _notes_ of the props, so let's retrieve that directly using [destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment):

```js
const App = ({ notes }) => {
  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.content}</li>
        ))}
      </ul>
    </div>
  );
};
```

If you have forgotten what destructuring means and how it works, please review the [section on destructuring](https://fullstackopen.com/en/part1/component_state_event_handlers#destructuring).

We'll separate displaying a single note into its own component _Note_:

```js
const Note = ({ note }) => {
  return <li>{note.content}</li>;
}; // +

const App = ({ notes }) => {
  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <Note key={note.id} note={note} />
        ))}
      </ul>
    </div>
  );
};
```

Note that the _key_ attribute must now be defined for the _Note_ components, and not for the _li_ tags like before.

A whole React application can be written in a single file. Although that is, of course, not very practical. Common practice is to declare each component in its own file as an _ES6-module_.

We have been using modules the whole time. The first few lines of the file _main.jsx_:

```js
import ReactDOM from "react-dom/client";
import App from "./App";
```

[import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import) two modules, enabling them to be used in that file. The module _react-dom/client_ is placed into the variable _ReactDOM_, and the module that defines the main component of the app is placed into the variable _App_

Let's move our _Note_ component into its own module.

In smaller applications, components are usually placed in a directory called _components_ within the _src_ directory. The convention is to name the file after the component. A possible directory structure for a project containing multiple components could be as follows:

```shell
src/
├── main.jsx
├── App.jsx
└── components/           # Folder for reusable components
    ├── Footer.jsx        # File named after the component
    ├── Note.jsx
    └── Notification.jsx
```

Now, we'll create a directory called _components_ for our application and place a file named _Note.jsx_ inside. The contents of the file are as follows:

```js
const Note = ({ note }) => {
  return <li>{note.content}</li>;
};

export default Note;
```

The last line of the module [exports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export) the declared module, the variable _Note_.

Now the file that is using the component - _App.jsx_ - can [import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import) the module:

```js
import Note from "./components/Note"; // +
const App = ({ notes }) => {
  // ...
};
```

The component exported by the module is now available for use in the variable _Note_, just as it was earlier.

Note that when importing our own components, their location must be given _in relation to the importing file_:

```js
"./components/Note";
```

The period - _._ - in the beginning refers to the current directory, so the module's location is a file called _Note.jsx_ in the _components_ sub-directory of the current directory. The filename extension _.jsx_ can be omitted.

Modules have plenty of other uses other than enabling component declarations to be separated into their own files. We will get back to them later in this course.

The current code of the application can be found on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-1).

Note that the _main_ branch of the repository contains the code for a later version of the application. The current code is in the branch [part2-1](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-1):

![GitHub branch screenshot](https://fullstackopen.com/static/f356d587d39215504b8bd17318b6b603/5a190/2e.png)

If you clone the project, run the command _npm install_ before starting the application with _npm run dev_.
