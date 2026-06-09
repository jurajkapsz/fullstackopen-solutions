---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# MongoDB

To store our saved notes indefinitely, we need a database. Most of the courses taught at the University of Helsinki use relational databases. In most parts of this course, we will use [MongoDB](https://www.mongodb.com/) which is a [document database](https://en.wikipedia.org/wiki/Document-oriented_database).

The reason for using Mongo as the database is its lower complexity compared to a relational database. [Part 13](/en/part13) of the course shows how to build Node.js backends that use a relational database.

Document databases differ from relational databases in how they organize data as well as in the query languages they support. Document databases are usually categorized under the [NoSQL](https://en.wikipedia.org/wiki/NoSQL) umbrella term.

You can read more about document databases and NoSQL from the course material for [week 7](https://tikape-s18.mooc.fi/part7/) of the Introduction to Databases course. Unfortunately, the material is currently only available in Finnish.

Read now the chapters on [collections](https://docs.mongodb.com/manual/core/databases-and-collections/) and [documents](https://docs.mongodb.com/manual/core/document/) from the MongoDB manual to get a basic idea of how a document database stores data.

Naturally, you can install and run MongoDB on your computer. However, the internet is also full of Mongo database services that you can use. Our preferred MongoDB provider in this course will be [MongoDB Atlas](https://www.mongodb.com/atlas/database).

Once you've created and logged into your account, let's create a new cluster using the button visible on the front page. From the view that opens, select the free plan, determine the cloud provider and data center, and create the cluster:

![mongodb picking shared, aws and region](https://fullstackopen.com/static/ce9c4c24088c7122099309a59a450d08/5a190/mongo2.png)

The provider selected is _AWS_ and the region is _Stockholm (eu-north-1)_. Note that if you choose something else, your database connection string will be slightly different from this example. Wait for the cluster to be ready, which will take a few minutes.

**NB** do not continue before the cluster is ready.

Let's use the _security_ tab for creating user credentials for the database. Please note that these are not the same credentials you use for logging into MongoDB Atlas. These will be used for your application to connect to the database.

![mongodb security quickstart](https://fullstackopen.com/static/123732e6dc0886518b920c2b7a70a675/5a190/mongo3.png)

Next, we have to define the IP addresses that are allowed access to the database. For the sake of simplicity we will allow access from all IP addresses:

![mongodb network access/add ip access list](https://fullstackopen.com/static/c25b097cd7a4121ead0fc51ea9eca41c/5a190/mongo4.png)

Note: In case the modal menu is different for you, according to MongoDB documentation, adding 0.0.0.0 as an IP allows access from anywhere as well.

Finally, we are ready to connect to our database. To do this, we need the database connection string, which can be found by selecting _Connect_ and then _Drivers_ from the view, under the _Connect to your application_ section:

![mongodb database deployment connect](https://fullstackopen.com/static/4c27952c9018ceba1466ab0ec223c35a/5a190/mongo5.png)

The view displays the _MongoDB URI_, which is the address of the database that we will supply to the MongoDB client library we will add to our application:

![mongodb connect application](https://fullstackopen.com/static/a9e1c47f278de6f5fe70e383fb795e54/5a190/mongo6new.png)

The address looks like this:

```js
mongodb+srv://fullstack:thepasswordishere@cluster0.a5qfl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

We are now ready to use the database.

We could use the database directly from our JavaScript code with the [official MongoDB Node.js driver](https://mongodb.github.io/node-mongodb-native/) library, but it is quite cumbersome to use. We will instead use the [Mongoose](http://mongoosejs.com/index.html) library that offers a higher-level API.

Mongoose could be described as an _object document mapper_ (ODM), and saving JavaScript objects as Mongo documents is straightforward with this library.

Let's install Mongoose in our notes project backend:

```bash
npm install mongoose
```

Let's not add any code dealing with Mongo to our backend just yet. Instead, let's make a practice application by creating a new file, _mongo.js_ in the root of the notes backend application:

```js
const mongoose = require("mongoose");

if (process.argv.length < 3) {
  console.log("give password as argument");
  process.exit(1);
}

const password = process.argv[2];

const url = `mongodb+srv://fullstack:${password}@cluster0.a5qfl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.set("strictQuery", false);

mongoose.connect(url, { family: 4 });

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
});

const Note = mongoose.model("Note", noteSchema);

const note = new Note({
  content: "HTML is easy",
  important: true,
});

note.save().then((result) => {
  console.log("note saved!");
  mongoose.connection.close();
});
```

**NB:** Depending on which region you selected when building your cluster, the _MongoDB URI_ may be different from the example provided above. You should verify and use the correct URI that was generated from MongoDB Atlas.

The connection to the database is established with the command:

```js
mongoose.connect(url, { family: 4 });
```

The method takes the database URL as the first argument and an object that defines the required settings as the second argument. MongoDB Atlas supports only IPv4 addresses, so with the object _{ family: 4 }_ we specify that the connection should always use IPv4.

The practice application assumes that it will be passed the password from the credentials we created in MongoDB Atlas, as a command line parameter. We can access the command line parameter like this:

```js
const password = process.argv[2];
```

When the code is run with the command _node mongo.js yourPassword_, Mongo will add a new document to the database.

**NB:** Please note the password is the password created for the database user, not your MongoDB Atlas password. Also, if you created a password with special characters, then you'll need to [URL encode that password](https://docs.atlas.mongodb.com/troubleshoot-connection/#special-characters-in-connection-string-password).

We can view the current state of the database from the MongoDB Atlas from _Browse collections_, in the Database tab.

![mongodb databases browse collections button](https://fullstackopen.com/static/b92e7638ef07610e97be0f557a4d644d/5a190/mongo7.png)

As the view states, the _document_ matching the note has been added to the _notes_ collection in the _myFirstDatabase_ database.

![mongodb collections tab db myfirst app notes](https://fullstackopen.com/static/2085cdc4f6c22271326e739af65640de/5a190/mongo8new.png)

Let's destroy the default database _test_ and change the name of the database referenced in our connection string to _noteApp_ instead, by modifying the URI:

```js
const url = `mongodb+srv://fullstack:${password}@cluster0.a5qfl.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`;
```

Let's run our code again:

![mongodb collections tab noteApp notes](https://fullstackopen.com/static/9bdc595af70c904731fa90e1e4a89242/5a190/mongo9.png)

The data is now stored in the right database. The view also offers the _create database_ functionality, that can be used to create new databases from the website. Creating a database like this is not necessary, since MongoDB Atlas automatically creates a new database when an application tries to connect to a database that does not exist yet.
