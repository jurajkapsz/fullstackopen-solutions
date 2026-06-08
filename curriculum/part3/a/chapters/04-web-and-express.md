---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Web and Express

Let's get back to our application and make the following changes:

```js
const express = require("express");
const app = express();

let notes = [
  // ...
];

app.get("/", (request, response) => {
  response.send("<h1>Hello World!</h1>");
});

app.get("/api/notes", (request, response) => {
  response.json(notes);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

To get the new version of our application into use, first we have to restart it.

The application did not change a whole lot. Right at the beginning of our code, we're importing _express_, which this time is a _function_ that is used to create an Express application stored in the _app_ variable:

```js
const express = require("express");
const app = express();
```

Next, we define two _routes_ to the application. The first one defines an event handler that is used to handle HTTP GET requests made to the application's _/_ root:

```js
app.get("/", (request, response) => {
  response.send("<h1>Hello World!</h1>");
});
```

The event handler function accepts two parameters. The first [request](http://expressjs.com/en/4x/api.html#req) parameter contains all of the information of the HTTP request, and the second [response](http://expressjs.com/en/4x/api.html#res) parameter is used to define how the request is responded to.

In our code, the request is answered by using the [send](http://expressjs.com/en/4x/api.html#res.send) method of the _response_ object. Calling the method makes the server respond to the HTTP request by sending a response containing the string `<h1>Hello World!</h1>` that was passed to the _send_ method. Since the parameter is a string, Express automatically sets the value of the _Content-Type_ header to be _text/html_. The status code of the response defaults to 200.

We can verify this from the _Network_ tab in developer tools:

![network tab in dev tools](https://fullstackopen.com/static/db016b053153eda01c97cbc69270f934/5a190/5.png)

The second route defines an event handler that handles HTTP GET requests made to the _notes_ path of the application:

```js
app.get("/api/notes", (request, response) => {
  response.json(notes);
});
```

The request is responded to with the [json](http://expressjs.com/en/4x/api.html#res.json) method of the _response_ object. Calling the method will send the **notes** array that was passed to it as a JSON formatted string. Express automatically sets the _Content-Type_ header with the appropriate value of _application/json_.

![api/notes gives the formatted JSON data again](https://fullstackopen.com/static/e4e09b83830b038866d3604ba7f554c7/5a190/6new.png)

Next, let's take a quick look at the data sent in JSON format.

In the earlier version where we were only using Node, we had to transform the data into the JSON formatted string with the _JSON.stringify_ method:

```js
response.end(JSON.stringify(notes));
```

With Express, this is no longer required, because this transformation happens automatically.

It's worth noting that [JSON](https://en.wikipedia.org/wiki/JSON) is a data format. However, it's often represented as a string and is not the same as a JavaScript object, like the value assigned to _notes_.

The experiment shown below illustrates this point:

![node terminal demonstrating json is of type string](https://fullstackopen.com/static/ab5b5f7c5d8e4b01881bbd927f04ed43/5a190/5.png)

The experiment above was done in the interactive [node-repl](https://nodejs.org/docs/latest-v18.x/api/repl.html). You can start the interactive node-repl by typing in _node_ in the command line. The repl is particularly useful for testing how commands work while you're writing application code. I highly recommend this!
