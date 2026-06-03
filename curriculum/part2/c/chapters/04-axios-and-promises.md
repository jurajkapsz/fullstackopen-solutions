---
source: https://fullstackopen.com/en/part2/getting_data_from_server
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Axios and promises

Now we are ready to use Axios. Going forward, json-server is assumed to be running on port 3001.

NB: To run json-server and your react app simultaneously, you may need to use two terminal windows. One to keep json-server running and the other to run our React application.

The library can be brought into use the same way other libraries, i.e., by using an appropriate _import_ statement.

Add the following to the file _main.jsx_:

```js
import axios from "axios";

const promise = axios.get("http://localhost:3001/notes");
console.log(promise);

const promise2 = axios.get("http://localhost:3001/foobar");
console.log(promise2);
```

If you open [http://localhost:5173/](http://localhost:5173/) in the browser, this should be printed to the console

![promises printed to console](https://fullstackopen.com/static/4fc5b28367c364237b3f37017125e346/5a190/16new.png)

Axios' method _get_ returns a [promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises).

The documentation on Mozilla's site states the following about promises:

> _A Promise is an object representing the eventual completion or failure of an asynchronous operation._

In other words, a promise is an object that represents an asynchronous operation. A promise can have three distinct states:

- The promise is _pending_: It means that the asynchronous operation corresponding to the promise has not yet finished and the final value is not available yet.
- The promise is _fulfilled_: It means that the operation has been completed and the final value is available, which generally is a successful operation.
- The promise is _rejected_: It means that an error prevented the final value from being determined, which generally represents a failed operation.

There are many details related to promises, but understanding these three states is sufficient for us for now. If you want, you can read more about promises in [Mozilla's documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise).

The first promise in our example is _fulfilled_, representing a successful _axios.get('http://localhost:3001/notes')_ request. The second one, however, is _rejected_, and the console tells us the reason. It looks like we were trying to make an HTTP GET request to a non-existent address.

If, and when, we want to access the result of the operation represented by the promise, we must register an event handler to the promise. This is achieved using the method _then_:

```js
const promise = axios.get("http://localhost:3001/notes");

promise.then((response) => {
  console.log(response);
});
```

The following is printed to the console:

![json object data printed to console](https://fullstackopen.com/static/83c299b357ca5f9ebe7540ad572fd701/5a190/17new.png)

The JavaScript runtime environment calls the callback function registered by the _then_ method providing it with a _response_ object as a parameter. The _response_ object contains all the essential data related to the response of an HTTP GET request, which would include the returned _data_, _status code_, and _headers_.

Storing the promise object in a variable is generally unnecessary, and it's instead common to chain the _then_ method call to the axios method call, so that it follows it directly:

```js
axios.get("http://localhost:3001/notes").then((response) => {
  const notes = response.data;
  console.log(notes);
});
```

The callback function now takes the data contained within the response, stores it in a variable, and prints the notes to the console.

A more readable way to format _chained_ method calls is to place each call on its own line:

```js
axios.get("http://localhost:3001/notes").then((response) => {
  const notes = response.data;
  console.log(notes);
});
```

The data returned by the server is plain text, basically just one long string. The axios library is still able to parse the data into a JavaScript array, since the server has specified that the data format is _application/json; charset=utf-8_ (see the previous image) using the _content-type_ header.

We can finally begin using the data fetched from the server.

Let's try and request the notes from our local server and render them, initially as the App component. Please note that this approach has many issues, as we're rendering the entire _App_ component only when we successfully retrieve a response:

```js
import ReactDOM from "react-dom/client";
import axios from "axios";
import App from "./App";

axios.get("http://localhost:3001/notes").then((response) => {
  const notes = response.data;
  ReactDOM.createRoot(document.getElementById("root")).render(
    <App notes={notes} />,
  );
});
```

This method could be acceptable in some circumstances, but it's somewhat problematic. Let's instead move the fetching of the data into the _App_ component.

What's not immediately obvious, however, is where the command _axios.get_ should be placed within the component.
