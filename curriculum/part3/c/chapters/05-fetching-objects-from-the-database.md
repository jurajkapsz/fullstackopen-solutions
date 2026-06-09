---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Fetching objects from the database

Let's comment out the code for generating new notes and replace it with the following:

```js
Note.find({}).then((result) => {
  result.forEach((note) => {
    console.log(note);
  });
  mongoose.connection.close();
});
```

When the code is executed, the program prints all the notes stored in the database:

![node mongo.js outputs notes as JSON](https://fullstackopen.com/static/e71d12d6187f8507bbbe598b9cef6972/5a190/70new.png)

The objects are retrieved from the database with the [find](https://mongoosejs.com/docs/api/model.html#model_Model-find) method of the _Note_ model. The parameter of the method is an object expressing search conditions. Since the parameter is an empty object`{}`, we get all of the notes stored in the _notes_ collection.

The search conditions adhere to the Mongo search query [syntax](https://www.mongodb.com/docs/manual/tutorial/query-documents/).

We could restrict our search to only include important notes like this:

```js
Note.find({ important: true }).then((result) => {
  // ...
});
```
