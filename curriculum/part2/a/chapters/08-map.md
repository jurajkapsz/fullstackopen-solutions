---
source: https://fullstackopen.com/en/part2/rendering_a_collection_modules
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Map

Understanding how the array method `map` works is crucial for the rest of the course.

The application contains an array called _notes_:

```js
const notes = [
  {
    id: 1,
    content: "HTML is easy",
    important: true,
  },
  {
    id: 2,
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: 3,
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];
```

Let's pause for a moment and examine how _map_ works.

If the following code is added to, let's say, the end of the file:

```js
const result = notes.map((note) => note.id);
console.log(result);
```

_[1, 2, 3]_ will be printed to the console.
_map_ always creates a new array, the elements of which have been created from the elements of the original array by _mapping_: using the function given as a parameter to the _map_ method.

The function is

```js
(note) => note.id;
```

Which is an arrow function written in compact form. The full form would be:

```js
(note) => {
  return note.id;
};
```

The function gets a note object as a parameter and _returns_ the value of its _id_ field.

Changing the command to:

```js
const result = notes.map((note) => note.content);
```

will give you an array containing the contents of the notes.

This is already pretty close to the React code we used:

```js
notes.map((note) => <li key={note.id}>{note.content}</li>);
```

which generates an _li_ tag containing the contents of the note from each note object.

Because the function parameter passed to the _map_ method -

```js
(note) => <li key={note.id}>{note.content}</li>;
```

- is used to create view elements, the value of the variable must be rendered inside curly braces. Try to see what happens if the braces are removed.

The use of curly braces will cause some pain in the beginning, but you will get used to them soon enough. The visual feedback from React is immediate.
