---
source: https://fullstackopen.com/en/part4/user_administration
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# References across collections

If we were using a relational database the note would contain a _reference key_ to the user who created it. In document databases, we can do the same thing.

Let's assume that the _users_ collection contains two users:

```js
[
  {
    username: "mluukkai",
    _id: 123456,
  },
  {
    username: "hellas",
    _id: 141414,
  },
];
```

The _notes_ collection contains three notes that all have a _user_ field that references a user in the _users_ collection:

```js
[
  {
    content: "HTML is easy",
    important: false,
    _id: 221212,
    user: 123456,
  },
  {
    content: "The most important operations of HTTP protocol are GET and POST",
    important: true,
    _id: 221255,
    user: 123456,
  },
  {
    content: "A proper dinosaur codes with Java",
    important: false,
    _id: 221244,
    user: 141414,
  },
];
```

Document databases do not demand the foreign key to be stored in the note resources, it could _also_ be stored in the users collection, or even both:

```js
[
  {
    username: "mluukkai",
    _id: 123456,
    notes: [221212, 221255],
  },
  {
    username: "hellas",
    _id: 141414,
    notes: [221244],
  },
];
```

Since users can have many notes, the related ids are stored in an array in the _notes_ field.

Document databases also offer a radically different way of organizing the data: In some situations, it might be beneficial to nest the entire notes array as a part of the documents in the users collection:

```js
[
  {
    username: "mluukkai",
    _id: 123456,
    notes: [
      {
        content: "HTML is easy",
        important: false,
      },
      {
        content:
          "The most important operations of HTTP protocol are GET and POST",
        important: true,
      },
    ],
  },
  {
    username: "hellas",
    _id: 141414,
    notes: [
      {
        content: "A proper dinosaur codes with Java",
        important: false,
      },
    ],
  },
];
```

In this schema, notes would be tightly nested under users and the database would not generate ids for them.

The structure and schema of the database are not as self-evident as it was with relational databases. The chosen schema must support the use cases of the application the best. This is not a simple design decision to make, as all use cases of the applications are not known when the design decision is made.

Paradoxically, schema-less databases like Mongo require developers to make far more radical design decisions about data organization at the beginning of the project than relational databases with schemas. On average, relational databases offer a more or less suitable way of organizing data for many applications.
