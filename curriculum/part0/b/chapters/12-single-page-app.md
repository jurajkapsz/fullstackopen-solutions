---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Single page app

In our example app, the home page works like a traditional webpage: All of the logic is on the server, and the browser only renders the HTML as instructed.

The Notes page gives some of the responsibility, generating the HTML code for existing notes, to the browser. The browser tackles this task by executing the JavaScript code it fetched from the server. The code fetches the notes from the server as JSON data and adds HTML elements for displaying the notes to the page using the [DOM-API](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#document-object-model-or-dom).

In recent years, the [Single-page application](https://en.wikipedia.org/wiki/Single-page_application) (SPA) style of creating web applications has emerged. SPA-style websites don't fetch all of their pages separately from the server like our sample application does, but instead comprise only one HTML page fetched from the server, the contents of which are manipulated with JavaScript that executes in the browser.

The Notes page of our application bears some resemblance to SPA-style apps, but it's not quite there yet. Even though the logic for rendering the notes is run on the browser, the page still uses the traditional way of adding new notes. The data is sent to the server via the form's submit, and the server instructs the browser to reload the Notes page with a _redirect_.

A single-page app version of our example application can be found at [https://studies.cs.helsinki.fi/exampleapp/spa](https://studies.cs.helsinki.fi/exampleapp/spa). At first glance, the application looks exactly the same as the previous one. The HTML code is almost identical, but the JavaScript file is different (_spa.js_) and there is a small change in how the form-tag is defined:

![form with missing action and method](https://fullstackopen.com/static/cb1893b2f18168168b3337ef994f0347/5a190/25e.png)

The form has no _action_ or _method_ attributes to define how and where to send the input data.

Open the _Network_ tab and empty it. When you now create a new note, you'll notice that the browser sends only one request to the server.

![Network tab showing one POST request to new_note_spa](https://fullstackopen.com/static/07beb53097a520517c1c28ff17fc907a/5a190/26e.png)

The POST request to the address _new_note_spa_ contains the new note as JSON data containing both the content of the note (_content_) and the timestamp (_date_):

```js
{
  content: "single page app does not reload the whole page",
  date: "2019-05-25T15:15:59.905Z"
}
```

The _Content-Type_ header of the request tells the server that the included data is represented in JSON format.

![highlight of Content-type header with application/json value](https://fullstackopen.com/static/5819436c98e4cce143fce3fe9bc534b9/5a190/27e.png)

Without this header, the server would not know how to correctly parse the data.

The server responds with status code [201 created](https://httpstatuses.com/201). This time the server does not ask for a redirect, the browser stays on the same page, and it sends no further HTTP requests.

The SPA version of the app does not traditionally send the form data, but instead uses the JavaScript code it fetched from the server. We'll look into this code a bit, even though understanding all the details of it is not important just yet.

```js
var form = document.getElementById("notes_form");
form.onsubmit = function (e) {
  e.preventDefault();

  var note = {
    content: e.target.elements[0].value,
    date: new Date(),
  };

  notes.push(note);
  e.target.elements[0].value = "";
  redrawNotes();
  sendToServer(note);
};
```

The command _document.getElementById('notes_form')_ instructs the code to fetch a reference to the HTML form element on the page that has the ID "notes*form" and to register an \_event handler* to handle the form's submit event. The event handler immediately calls the method _e.preventDefault()_ to prevent the default handling of form's submit. The default method would send the data to the server and cause a new GET request, which we don't want to happen.

Then the event handler creates a new note, adds it to the notes list with the command _notes.push(note)_, rerenders the note list on the page and sends the new note to the server.

The code for sending the note to the server is as follows:

```js
var sendToServer = function (note) {
  var xhttpForPost = new XMLHttpRequest();
  // ...

  xhttpForPost.open("POST", "/new_note_spa", true);
  xhttpForPost.setRequestHeader("Content-type", "application/json");
  xhttpForPost.send(JSON.stringify(note));
};
```

The code determines that the data is to be sent with an HTTP POST request and the data type is to be JSON. The data type is determined with a _Content-type_ header. Then the data is sent as JSON string.

The application code is available at [https://github.com/mluukkai/example_app](https://github.com/mluukkai/example_app). It's worth remembering that the application is only meant to demonstrate the concepts of the course. The code follows a poor style of development in some measures, and should not be used as an example when creating your applications. The same is true for the URLs used. The URL _new_note_spa_ that new notes are sent to, does not adhere to current best practices.
