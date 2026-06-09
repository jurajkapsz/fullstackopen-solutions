---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Defining environment variables using the dotenv library

A more sophisticated way to define environment variables is to use the [dotenv](https://github.com/motdotla/dotenv#readme) library. You can install the library with the command:

```bash
npm install dotenv
```

To use the library, we create a _.env_ file at the root of the project. The environment variables are defined inside of the file, and it can look like this:

```bash
MONGODB_URI=mongodb+srv://fullstack:thepasswordishere@cluster0.a5qfl.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0
PORT=3001
```

We also added the hardcoded port of the server into the _PORT_ environment variable.

**The _.env_ file should be gitignored right away since we do not want to publish any confidential information publicly online!**

![.gitignore in vscode with .env line added](https://fullstackopen.com/static/e12482f21c1bd50aaa9fa2e9a85169f1/5a190/45ae.png)

The environment variables defined in the _.env_ file can be taken into use with the expression _require('dotenv').config()_ and you can reference them in your code just like you would reference normal environment variables, with the _process.env.MONGODB_URI_ syntax.

Let's load the environment variables at the beginning of the index.js file so that they are available throughout the entire application. Let's change the _index.js_ file in the following way:

```js
require("dotenv").config(); // +

const express = require("express");
const Note = require("./models/note"); // +
const app = express();
// ..

const PORT = process.env.PORT; // +

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

It's important that _dotenv_ gets imported before the _note_ model is imported. This ensures that the environment variables from the _.env_ file are available globally before the code from the other modules is imported.

## Important note about defining environment variables in Fly.io and Render

**Fly.io users:** Because GitHub is not used with Fly.io, the file .env also gets to the Fly.io servers when the app is deployed. Because of this, the env variables defined in the file will be available there.

However, a [better option](https://community.fly.io/t/clarification-on-environment-variables/6309) is to prevent .env from being copied to Fly.io by creating in the project root the file _.dockerignore_, with the following contents

```bash
.env
```

and set the env value from the command line with the command:

```bash
fly secrets set MONGODB_URI="mongodb+srv://fullstack:thepasswordishere@cluster0.a5qfl.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0"
```

**Render users:** When using Render, the database url is given by defining the proper env in the dashboard:

![browser showing render environment variables](https://fullstackopen.com/static/ae7c73092becbbef8aa45299e9b8fbcd/5a190/render-env.png)

Set just the URL starting with _mongodb+srv://..._ to the _value_ field.
