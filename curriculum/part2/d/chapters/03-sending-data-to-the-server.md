---
source: https://fullstackopen.com/en/part2/altering_data_in_server
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Sending Data to the Server

Let's make the following changes to the event handler responsible for creating a new note:

```js
const addNote = (event) => {
  event.preventDefault();
  const noteObject = {
    content: newNote,
    important: Math.random() < 0.5,
  };

  axios.post("http://localhost:3001/notes", noteObject).then((response) => {
    console.log(response);
  });
};
```

We create a new object for the note but omit the _id_ property since it's better to let the server generate ids for our resources.

The object is sent to the server using the axios _post_ method. The registered event handler logs the response that is sent back from the server to the console.

When we try to create a new note, the following output pops up in the console:

![data json output in console](https://fullstackopen.com/static/c5552febd21af4b5e6da5670e3eba1d0/5a190/20new.png)

The newly created note resource is stored in the value of the _data_ property of the _response_ object.

Quite often it is useful to inspect HTTP requests in the _Network_ tab of Chrome developer tools, which was used heavily at the beginning of [part 0](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#http-get).

We can use the inspector to check that the headers sent in the POST request are what we expected them to be:

![dev tools header shows 201 created for localhost:3001/notes](https://fullstackopen.com/static/7217b6f27cae05661ab551a88f8b1790/5a190/21new1.png)

Since the data we sent in the POST request was a JavaScript object, axios automatically knew to set the appropriate _application/json_ value for the _Content-Type_ header.

The tab _payload_ can be used to check the request data:

![devtools payload tab shows content and important fields from above](https://fullstackopen.com/static/358c88b68126856a6687eacc4e55e982/5a190/21new2.png)

Also the tab _response_ is useful, it shows what was the data the server responded with:

![devtools response tab shows same content as payload but with id field too](https://fullstackopen.com/static/288656b6f971e304bf63977170fe80d9/5a190/21new3.png)

The new note is not rendered to the screen yet. This is because we did not update the state of the _App_ component when we created it. Let's fix this:

```js
const addNote = (event) => {
  event.preventDefault();
  const noteObject = {
    content: newNote,
    important: Math.random() > 0.5,
  };

  axios.post("http://localhost:3001/notes", noteObject).then((response) => {
    setNotes(notes.concat(response.data));
    setNewNote("");
  });
};
```

The new note returned by the backend server is added to the list of notes in our application's state in the customary way of using the _setNotes_ function and then resetting the note creation form. An [important detail](https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps#handling-arrays) to remember is that the _concat_ method does not change the component's original state, but instead creates a new copy of the list.

Once the data returned by the server starts to have an effect on the behavior of our web applications, we are immediately faced with a whole new set of challenges arising from, for instance, the asynchronicity of communication. This necessitates new debugging strategies, console logging and other means of debugging become increasingly more important. We must also develop a sufficient understanding of the principles of both the JavaScript runtime and React components. Guessing won't be enough.

It's beneficial to inspect the state of the backend server, e.g. through the browser:

![JSON data output from backend](https://fullstackopen.com/static/b8be67ee9ba863e152d1282e3cf8127a/5a190/22.png)

This makes it possible to verify that all the data we intended to send was actually received by the server.

In the next part of the course, we will learn to implement our own logic in the backend. We will then take a closer look at tools like [Postman](https://www.postman.com/downloads/) that helps us to debug our server applications. However, inspecting the state of the json-server through the browser is sufficient for our current needs.

The code for the current state of our application can be found in the _part2-5_ branch on [GitHub](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part2-5).
