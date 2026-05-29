---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Forms and HTTP POST

Next, let's examine how adding a new note is done.

The Notes page contains a [form element](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Your_first_HTML_form).

![form element highlight in webpage and developer tools](https://fullstackopen.com/static/2dbe9f6d3c9999766d2cbad6200fea40/5a190/20e.png)

When the button on the form is clicked, the browser will send the user input to the server. Let's open the _Network_ tab and see what submitting the form looks like:

![Screenshot of the Network tab where the events for submitting the form are shown](https://fullstackopen.com/static/7951d2221d80f63a78350106150d5e61/5a190/21e.png)

Surprisingly, submitting the form causes no fewer than _five_ HTTP requests. The first one is the form submit event. Let's zoom into it:

![Detailed view of the first request](https://fullstackopen.com/static/ac09c143991ad160bdaa1c1381d93f7b/5a190/22e.png)

It is an [HTTP POST](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/POST) request to the server address _new_note_. The server responds with HTTP status code 302. This is a [URL redirect](https://en.wikipedia.org/wiki/URL_redirection), with which the server asks the browser to perform a new HTTP GET request to the address defined in the header's _Location_ - the address _notes_.

So, the browser reloads the Notes page. The reload causes three more HTTP requests: fetching the style sheet (main.css), the JavaScript code (main.js), and the raw data of the notes (data.json).

The Network tab also shows the data submitted with the form. You can view the data by first selecting the request name and then checking the Payload tab:

![form data dropdown in developer tools](https://fullstackopen.com/static/db8ee5a0d325d07f5c74562fdfa7b945/5a190/23g.png)

The Form tag has attributes _action_ and _method_, which define that submitting the form is done as an HTTP POST request to the address _new_note_.

![action and method highlight](https://fullstackopen.com/static/9463d1dca4170015c47e79065ff98820/5a190/24e.png)

The code on the server responsible for the POST request is quite simple (NB: this code is on the server, and not on the JavaScript code fetched by the browser):

```js
app.post("/new_note", (req, res) => {
  notes.push({
    content: req.body.note,
    date: new Date(),
  });

  return res.redirect("/notes");
});
```

Data is sent as the [body](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/POST) of the POST request.

The server can access the data by accessing the _req.body_ field of the request object _req_.

The server creates a new note object, and adds it to an array called _notes_.

```js
notes.push({
  content: req.body.note,
  date: new Date(),
});
```

Each note object has two fields: _content_ containing the actual content of the note, and _date_ containing the date and time the note was created.

The server does not save new notes to a database, so new notes disappear when the server is restarted.
