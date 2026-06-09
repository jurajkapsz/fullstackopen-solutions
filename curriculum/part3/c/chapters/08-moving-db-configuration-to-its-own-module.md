---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Moving db configuration to its own module

Before we refactor the rest of the backend to use the database, let's extract the Mongoose-specific code into its own module.

Let's create a new directory for the module called _models_, and add a file called _note.js_:

```js
const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

const url = process.env.MONGODB_URI; // +

console.log("connecting to", url);

mongoose
  .connect(url, { family: 4 })
  .then((result) => {
    console.log("connected to MongoDB");
  }) // +
  .catch((error) => {
    console.log("error connecting to MongoDB:", error.message);
  }); // +

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
});

noteSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Note", noteSchema); // +
```

There are some changes in the code compared to before. The database connection URL is now passed to the application via the MONGODB_URI environment variable, as hardcoding it into the application is not a good idea:

```js
const url = process.env.MONGODB_URI;
```

There are many ways to define the value of an environment variable. For example, we can define it when starting the application as follows:

```bash
MONGODB_URI="your_connection_string_here" npm run dev
```

We will soon learn a more sophisticated way to define environment variables.

The way that the connection is made has changed slightly:

```js
mongoose
  .connect(url, { family: 4 })
  .then((result) => {
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log("error connecting to MongoDB:", error.message);
  });
```

The method for establishing the connection is now given functions for dealing with a successful and unsuccessful connection attempt. Both functions just log a message to the console about the success status:

![node output when wrong username/password](https://fullstackopen.com/static/b7b715296b130693831cc719ea8d2f99/5a190/45e.png)

Defining Node [modules](https://nodejs.org/docs/latest-v18.x/api/modules.html) differs slightly from the way of defining [ES6 modules](/en/part2/rendering_a_collection_modules#refactoring-modules) in part 2.

The public interface of the module is defined by setting a value to the _module.exports_ variable. We will set the value to be the _Note_ model. The other things defined inside of the module, like the variables _mongoose_ and _url_ will not be accessible or visible to users of the module.

Importing the module happens by adding the following line to _index.js_:

```js
const Note = require("./models/note");
```

This way the _Note_ variable will be assigned to the same object that the module defines.
