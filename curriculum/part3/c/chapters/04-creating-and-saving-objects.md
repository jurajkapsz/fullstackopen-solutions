---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Creating and saving objects

Next, the application creates a new note object with the help of the _Note_ [model](https://mongoosejs.com/docs/models.html):

```js
const note = new Note({
  content: "HTML is Easy",
  important: false,
});
```

Models are _constructor functions_ that create new JavaScript objects based on the provided parameters. Since the objects are created with the model's constructor function, they have all the properties of the model, which include methods for saving the object to the database.

Saving the object to the database happens with the appropriately named _save_ method, which can be provided with an event handler with the _then_ method:

```js
note.save().then((result) => {
  console.log("note saved!");
  mongoose.connection.close();
});
```

When the object is saved to the database, the event handler provided to _then_ gets called. The event handler closes the database connection with the command `mongoose.connection.close()`. If the connection is not closed, the connection remains open until the program terminates.

The result of the save operation is in the _result_ parameter of the event handler. The result is not that interesting when we're storing one object in the database. You can print the object to the console if you want to take a closer look at it while implementing your application or during debugging.

Let's also save a few more notes by modifying the data in the code and by executing the program again.

**NB:** Unfortunately the Mongoose documentation is not very consistent, with parts of it using callbacks in its examples and other parts, other styles, so it is not recommended to copy and paste code directly from there. Mixing promises with old-school callbacks in the same code is not recommended.
