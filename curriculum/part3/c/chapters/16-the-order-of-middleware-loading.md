---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# The order of middleware loading

The execution order of middleware is the same as the order that they are loaded into Express with the _app.use_ function. For this reason, it is important to be careful when defining middleware.

The correct order is the following:

```js
app.use(express.static("dist"));
app.use(express.json());
app.use(requestLogger);

app.post("/api/notes", (request, response) => {
  const body = request.body;
  // ...
});

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: "unknown endpoint" });
};

// handler of requests with unknown endpoint
app.use(unknownEndpoint);

const errorHandler = (error, request, response, next) => {
  // ...
};

// handler of requests that result in errors
app.use(errorHandler);
```

The json-parser middleware should be among the very first middleware loaded into Express. If the order was the following:

```js
app.use(requestLogger); // request.body is undefined!

app.post("/api/notes", (request, response) => {
  // request.body is undefined!
  const body = request.body;
  // ...
});

app.use(express.json());
```

Then the JSON data sent with the HTTP requests would not be available for the logger middleware or the POST route handler, since the _request.body_ would be _undefined_ at that point.

It's also important that the middleware for handling unsupported routes is loaded only after all the endpoints have been defined, just before the error handler. For example, the following loading order would cause an issue:

```js
const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: "unknown endpoint" });
};

// handler of requests with unknown endpoint
app.use(unknownEndpoint);

app.get("/api/notes", (request, response) => {
  // ...
});
```

Now the handling of unknown endpoints is ordered _before the HTTP request handler_. Since the unknown endpoint handler responds to all requests with _404 unknown endpoint_, no routes or middleware will be called after the response has been sent by unknown endpoint middleware. The only exception to this is the error handler which needs to come at the very end, after the unknown endpoints handler.
