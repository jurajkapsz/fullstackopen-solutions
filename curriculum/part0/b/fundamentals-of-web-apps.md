---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Fundamentals of Web apps

Before we start programming, we will go through some principles of web development by examining an example application at [https://studies.cs.helsinki.fi/exampleapp](https://studies.cs.helsinki.fi/exampleapp).

The application exists only to demonstrate some basic concepts of the course, and is, by no means, an example of _how_ a modern web application should be made. On the contrary, it demonstrates some old techniques of web development, which could even be considered _bad practices_ nowadays.

Code will conform to contemporary best practices from [part 1](https://fullstackopen.com/en/part1) onwards.

Open the [example application](https://studies.cs.helsinki.fi/exampleapp) in your browser. Sometimes this takes a while.

The course material was done with and adapted for the Chrome browser.

**The 1st rule of web development**: Always keep the Developer Console open on your web browser. On macOS, open the console by pressing _fn_-_F12_ or _option-cmd-i_ simultaneously. On Windows or Linux, open the console by pressing _Fn_-_F12_ or _ctrl-shift-i_ simultaneously. The console can also be opened via the [context menu](https://en.wikipedia.org/wiki/Menu_key).

Remember to _always_ keep the Developer Console open when developing web applications.

The console looks like this:

![A screenshot of the developer tools open in a browser](https://fullstackopen.com/static/aaaefdadeccea5768728b3cdd41fd8f2/5a190/1e.png)

Make sure that the _Network_ tab is open, and check the _Disable cache_ option as shown. _Preserve log_ can also be useful (it saves the logs printed by the application when the page is reloaded) as well as "Hide extension URLs"(hides requests of any extensions installed in the browser, not shown in the picture above).

**NB:** The most important tab is the _Console_ tab. However, in this introduction, we will be using the _Network_ tab quite a bit.

## HTTP GET

The server and the web browser communicate with each other using the [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) protocol. The _Network_ tab shows how the browser and the server communicate.

When you reload the page (To refresh a webpage, on windows, press the _Fn_-_F5_ keys. On macOS, press _command_-_R_. Or press the ↻ symbol on your browser), the console will show that two events have happened:

- The browser has fetched the contents of the page _studies.cs.helsinki.fi/exampleapp_ from the server
- And has downloaded the image _kuva.png_

![Screenshot of the developer console showing these two events](https://fullstackopen.com/static/af6f88822db737cac2ea80d9343756fc/5a190/2e.png)

On a small screen, you might have to widen the console window to see these.

Clicking the first event reveals more information on what's happening:

![Detailed view of a single event](https://fullstackopen.com/static/ddcd5afaeabfc1b0e8a4325bfeff90ee/5a190/3e.png)

The upper part, _General_, shows that the browser requested the address _[https://studies.cs.helsinki.fi/exampleapp](https://studies.cs.helsinki.fi/exampleapp)_ (though the address has changed slightly since this picture was taken) using the [GET](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/GET) method, and that the request was successful, because the server response had the [Status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes) 200.

The request and the server response have several [headers](https://en.wikipedia.org/wiki/List_of_HTTP_header_fields):

![Screenshot of response headers](https://fullstackopen.com/static/5e6569d4ad80edce4a03a25358b8f195/5a190/4e.png)

The _Response headers_ on top tell us e.g. the size of the response in bytes and the exact time of the response. An important header [Content-Type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type) tells us that the response is a text file in [utf-8](https://en.wikipedia.org/UTF-8) format and the contents of which have been formatted with HTML. This way the browser knows the response to be a regular [HTML](https://en.wikipedia.org/wiki/HTML) page and to render it to the browser 'like a web page'.

The _Response_ tab shows the response data, a regular HTML page. The _body_ section determines the structure of the page rendered to the screen:

![Screenshot of the response tab](https://fullstackopen.com/static/4e49815c455c943b6eb14fe8cc0cefb3/5a190/5e.png)

The page contains a [div](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div) element, which in turn contains a heading, a link to the page _notes_, and an [img](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img) tag, and displays the number of notes created.

Because of the img tag, the browser does a second _HTTP request_ to fetch the image _kuva.png_ from the server. The details of the request are as follows:

![Detailed view of the second event](https://fullstackopen.com/static/f053fa9082a1ad72066fa193346d0378/5a190/6e.png)

The request was made to the address [https://studies.cs.helsinki.fi/exampleapp/kuva.png](https://studies.cs.helsinki.fi/exampleapp/kuva.png) and its type is HTTP GET. The response headers tell us that the response size is 89350 bytes, and its [Content-type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type) is _image/png_, so it is a png image. The browser uses this information to render the image correctly to the screen.

The chain of events caused by opening the page [https://studies.cs.helsinki.fi/exampleapp](https://studies.cs.helsinki.fi/exampleapp) on a browser forms the following [sequence diagram](https://www.geeksforgeeks.org/unified-modeling-language-uml-sequence-diagrams/):

![Sequence diagram of the flow covered above](https://fullstackopen.com/static/22b2a40c65af76b2b4b28e57d186a9af/5a190/7m.png)

The sequence diagram visualizes how the browser and server are communicating over time. The time flows in the diagram from top to bottom, so the diagram starts with the first request that the browser sends to server, followed by the response.

First, the browser sends an HTTP GET request to the server to fetch the HTML code of the page. The _img_ tag in the HTML prompts the browser to fetch the image _kuva.png_. The browser renders the HTML page and the image to the screen.

Even though it is difficult to notice, the HTML page begins to render before the image has been fetched from the server.

## Traditional web applications

The homepage of the example application works like a _traditional web application_. When entering the page, the browser fetches the HTML document detailing the structure and the textual content of the page from the server.

The server has formed this document somehow. The document can be a _static_ text file saved into the server's directory. The server can also form the HTML documents _dynamically_ according to the application's code, using, for example, data from a database. The HTML code of the example application has been formed dynamically because it contains information on the number of created notes.

The HTML code of the homepage is formed dynamically on the server as follows:

```js
const getFrontPageHtml = (noteCount) => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
      </head>
      <body>
        <div class='container'>
          <h1>Full stack example app</h1>
          <p>number of notes created ${noteCount}</p>
          <a href='/notes'>notes</a>
          <img src='kuva.png' width='200' />
        </div>
      </body>
    </html>
`;
};

app.get("/", (req, res) => {
  const page = getFrontPageHtml(notes.length);
  res.send(page);
});
```

You don't have to understand the code just yet.

The content of the HTML page has been saved as a template string or a string that allows for evaluating, for example, variables, like _noteCount_, in the midst of it. The dynamically changing part of the homepage, the number of saved notes (in the code _noteCount_), is replaced by the current number of notes (in the code _notes.length_) in the template string.

Writing HTML amid the code is of course not smart, but for old-school PHP programmers, it was a normal practice.

In traditional web applications, the browser is "dumb". It only fetches HTML data from the server, and all application logic is on the server. A server can be created using [Java Spring](https://spring.io/projects/spring-framework) , [Python Flask](https://flask.palletsprojects.com/en/2.2.x/) or [Ruby on Rails](http://rubyonrails.org/) to name just a few examples.

The example uses [Express](https://expressjs.com/) library with Node.js. This course will use Node.js and Express to create web servers.

## Running application logic in the browser

Keep the Developer Console open. Empty the console by clicking the 🚫 symbol, or by typing clear() in the console. Now when you go to the [notes](https://fullstackopen.com/en/part0/fundamentals_of_web_apps/notes) page, the browser does 4 HTTP requests:

![Screenshot of the developer console with the 4 requests visible](https://fullstackopen.com/static/02ed5b206f76e1f9bcf4ad3ffff8a2b4/5a190/8e.png)

All of the requests have _different_ types. The first request's type is _document_. It is the HTML code of the page, and it looks as follows:

![Detailed view of the first request](https://fullstackopen.com/static/8856aaf0012972e3b7d5b1dfc6aaa3f6/5a190/9e.png)

When we compare the page shown on the browser and the HTML code returned by the server, we notice that the code does not contain the list of notes. The [head](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head) section of the HTML contains a [script](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script) tag, which causes the browser to fetch a JavaScript file called _main.js_.

The JavaScript code looks as follows:

```js
var xhttp = new XMLHttpRequest();

xhttp.onreadystatechange = function () {
  if (this.readyState == 4 && this.status == 200) {
    const data = JSON.parse(this.responseText);
    console.log(data);

    var ul = document.createElement("ul");
    ul.setAttribute("class", "notes");

    data.forEach(function (note) {
      var li = document.createElement("li");

      ul.appendChild(li);
      li.appendChild(document.createTextNode(note.content));
    });

    document.getElementById("notes").appendChild(ul);
  }
};

xhttp.open("GET", "/data.json", true);
xhttp.send();
```

The details of the code are not important right now, but some code has been included to spice up the images and the text. We will properly start coding in [part 1](https://fullstackopen.com/en/part1). The sample code in this part is actually not relevant at all to the coding techniques of this course.

> Some might wonder why xhttp-object is used instead of the modern fetch. This is due to not wanting to go into promises at all yet, and the code having a secondary role in this part. We will return to modern ways to make requests to the server in [part 2](https://fullstackopen.com/en/part2).

Immediately after fetching the _script_ tag, the browser begins to execute the code.

The last two lines instruct the browser to do an HTTP GET request to the server's address _/data.json_:

```js
xhttp.open("GET", "/data.json", true);
xhttp.send();
```

This is the bottom-most request shown on the Network tab.

We can try going to the address [https://studies.cs.helsinki.fi/exampleapp/data.json](https://studies.cs.helsinki.fi/exampleapp/data.json) straight from the browser:

![Raw JSON Data](https://fullstackopen.com/static/cb83e4c1c89fd4bc662942457f30403e/5a190/10e.png)

There we find the notes in [JSON](https://en.wikipedia.org/wiki/JSON) "raw data". By default, Chromium-based browsers are not too good at displaying JSON data. Plugins can be used to handle the formatting. Install, for example, [JSONView](https://chromewebstore.google.com/detail/gmegofmjomhknnokphhckolhcffdaihd) on Chrome, and reload the page. The data is now nicely formatted:

![Formatted JSON output](https://fullstackopen.com/static/fd335c19a19f2176040834b7c5533193/5a190/11e.png)

So, the JavaScript code of the notes page above downloads the JSON data containing the notes, and forms a bullet-point list from the note contents:

This is done by the following code:

```js
const data = JSON.parse(this.responseText);
console.log(data);

var ul = document.createElement("ul");
ul.setAttribute("class", "notes");

data.forEach(function (note) {
  var li = document.createElement("li");

  ul.appendChild(li);
  li.appendChild(document.createTextNode(note.content));
});

document.getElementById("notes").appendChild(ul);
```

The code first creates an unordered list with a [ul](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul)-tag...

```js
var ul = document.createElement("ul");
ul.setAttribute("class", "notes");
```

...and then adds one [li](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li)-tag for each note. Only the _content_ field of each note becomes the contents of the li-tag. The timestamps found in the raw data are not used for anything here.

```js
data.forEach(function (note) {
  var li = document.createElement("li");

  ul.appendChild(li);
  li.appendChild(document.createTextNode(note.content));
});
```

Now open the _Console_ tab on your Developer Console:

![Screenshot of the console tab on the developer console](https://fullstackopen.com/static/7b61ba46a7734400891ed78cf57011cb/5a190/12e.png)

By clicking the little triangle at the beginning of the line, you can expand the text on the console.

![Screenshot of one of the previously collapsed entries expanded](https://fullstackopen.com/static/b6c827a56505ac8a9243162a448ada21/5a190/13e.png)

This output on the console is caused by the _console.log_ command in the code:

```js
const data = JSON.parse(this.responseText);
console.log(data);
```

So, after receiving data from the server, the code prints it to the console.

The _Console_ tab and the _console.log_ command will become very familiar to you during the course.

## Event handlers and Callback functions

The structure of this code is a bit odd:

```js
var xhttp = new XMLHttpRequest();

xhttp.onreadystatechange = function () {
  // code that takes care of the server response
};

xhttp.open("GET", "/data.json", true);
xhttp.send();
```

The request to the server is sent on the last line, but the code to handle the response can be found further up. What's going on?

```js
xhttp.onreadystatechange = function () {
```

On this line, an _event handler_ for the event _onreadystatechange_ is defined for the _xhttp_ object doing the request. When the state of the object changes, the browser calls the event handler function. The function code checks that the [readyState](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/readyState) equals 4 (which depicts the situation _The operation is complete_) and that the HTTP status code of the response is 200.

```js
xhttp.onreadystatechange = function () {
  if (this.readyState == 4 && this.status == 200) {
    // code that takes care of the server response
  }
};
```

The mechanism of invoking event handlers is very common in JavaScript. Event handler functions are called [callback](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function) functions. The application code does not invoke the functions itself, but the runtime environment - the browser - invokes the function at an appropriate time when the _event_ has occurred.

## Document Object Model or DOM

We can think of HTML pages as implicit tree structures.

```text
html
  head
    link
    script
  body
    div
      h1
      div
        ul
          li
          li
          li
      form
        input
        input
```

The same treelike structure can be seen on the console's _Elements_ tab.

![A screenshot of the Elements tab of the developer console](https://fullstackopen.com/static/081eb2d1f52d2536382d5d3efe0bc87f/5a190/14e.png)

The functioning of the browser is based on the idea of depicting HTML elements as a tree.

Document Object Model, or [DOM](https://en.wikipedia.org/wiki/Document_Object_Model), is an Application Programming Interface (_API_) that enables programmatic modification of the _element trees_ corresponding to web pages.

The JavaScript code introduced in the previous chapter used the DOM-API to add a list of notes to the page.

The following code creates a new node, assigns it to the variable _ul_, and adds some child nodes to it:

```js
var ul = document.createElement("ul");

data.forEach(function (note) {
  var li = document.createElement("li");

  ul.appendChild(li);
  li.appendChild(document.createTextNode(note.content));
});
```

Finally, the tree branch of the _ul_ variable is connected to its proper place in the HTML tree of the whole page:

```js
document.getElementById("notes").appendChild(ul);
```

## Manipulating the document object from console

The topmost node of the DOM tree of an HTML document is called the _document_ object. We can perform various operations on a webpage using the DOM-API. You can access the _document_ object by typing _document_ into the Console tab:

![document in console tab of developer tools](https://fullstackopen.com/static/ac9364f4d597d187d271a1628a332e7d/5a190/15e.png)

Let's add a new note to the page from the console.

First, we'll get the list of notes from the page. The list is in the first ul-element of the page:

```js
list = document.getElementsByTagName("ul")[0];
```

Then create a new li-element and add some text content to it:

```js
newElement = document.createElement("li");
newElement.textContent = "Page manipulation from console is easy";
```

And add the new li-element to the list:

```js
list.appendChild(newElement);
```

![Screenshot of the page with the new note added to the list](https://fullstackopen.com/static/5971f5573de2bc91961f679e27430097/5a190/16e.png)

Even though the page updates on your browser, the changes are not permanent. If the page is reloaded, the new note will disappear, because the changes were not pushed to the server. The JavaScript code the browser fetches will always create the list of notes based on JSON data from the address [https://studies.cs.helsinki.fi/exampleapp/data.json](https://studies.cs.helsinki.fi/exampleapp/data.json).

## CSS

The _head_ element of the HTML code of the Notes page contains a [link](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link) tag, which determines that the browser must fetch a [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) style sheet from the address [main.css](https://studies.cs.helsinki.fi/exampleapp/main.css).

Cascading Style Sheets, or CSS, is a style sheet language used to determine the appearance of web pages.

The fetched CSS file looks as follows:

```css
.container {
  padding: 10px;
  border: 1px solid;
}

.notes {
  color: blue;
}
```

The file defines two [class selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Class_selectors). These are used to select certain parts of the page and to define styling rules to style them.

A class selector definition always starts with a period and contains the name of the class.

Classes are [attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/class), which can be added to HTML elements.

CSS attributes can be examined in the _Elements_ tab of the console:

![Screenshot of the Elements tab on the developer console](https://fullstackopen.com/static/4504fc2e95de826dd766aca1d0940ea4/5a190/17e.png)

The outermost _div_ element has the class _container_. The _ul_ element containing the list of notes has the class _notes_.

The CSS rule defines that elements with the _container_ class will be outlined with a one-pixel wide [border](https://developer.mozilla.org/en-US/docs/Web/CSS/border). It also sets 10-pixel [padding](https://developer.mozilla.org/en-US/docs/Web/CSS/padding) on the element. This adds some empty space between the element's content and the border.

The second CSS rule sets the text color of the _notes_ class as blue.

HTML elements can also have other attributes apart from classes. The _div_ element containing the notes has an [id](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) attribute. JavaScript code uses the id to find the element.

The _Elements_ tab of the console can be used to change the styles of the elements.

![developer tools elements tab showing CSS rules applied to container class](https://fullstackopen.com/static/ef664dbcddaeef64c5ff6e180e42e5ca/5a190/18e.png)

Changes made on the console will not be permanent. If you want to make lasting changes, they must be saved to the CSS style sheet on the server.

## Loading a page containing JavaScript - review

Let's review what happens when the page [https://studies.cs.helsinki.fi/exampleapp/notes](https://studies.cs.helsinki.fi/exampleapp/notes) is opened on the browser.

![sequence diagram of browser/server interaction](https://fullstackopen.com/static/15a8e6a030a5d6b3d2b4b459c3f2f10f/5a190/19m.png)

- The browser fetches the HTML code defining the content and the structure of the page from the server using an HTTP GET request.
- Links in the HTML code cause the browser to also fetch the CSS style sheet _main.css_...
- ...and the JavaScript code file _main.js_
- The browser executes the JavaScript code. The code makes an HTTP GET request to the address [https://studies.cs.helsinki.fi/exampleapp/data.json](https://studies.cs.helsinki.fi/exampleapp/data.json), which returns the notes as JSON data.
- When the data has been fetched, the browser executes an _event handler_, which renders the notes to the page using the DOM-API.

## Forms and HTTP POST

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

## AJAX

The Notes page of the application follows an early-nineties style of web development and uses "Ajax". As such, it's on the crest of the wave of early 2000s web technology.

[AJAX](<https://en.wikipedia.org/wiki/Ajax_(programming)>) (Asynchronous JavaScript and XML) is a term introduced in February 2005 on the back of advancements in browser technology to describe a new revolutionary approach that enabled the fetching of content to web pages using JavaScript included within the HTML, without the need to rerender the page.

Before the AJAX era, all web pages worked like the [traditional web application](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#traditional-web-applications) we saw earlier in this chapter. All of the data shown on the page was fetched with the HTML code generated by the server.

The Notes page uses AJAX to fetch the notes data. Submitting the form still uses the traditional mechanism of submitting web forms.

The application URLs reflect the old, carefree times. JSON data is fetched from the URL [https://studies.cs.helsinki.fi/exampleapp/data.json](https://studies.cs.helsinki.fi/exampleapp/data.json) and new notes are sent to the URL [https://studies.cs.helsinki.fi/exampleapp/new_note](https://studies.cs.helsinki.fi/exampleapp/new_note). Nowadays URLs like these would not be considered acceptable, as they don't follow the generally acknowledged conventions of [RESTful](https://en.wikipedia.org/wiki/Representational_state_transfer#Applied_to_web_services) APIs, which we'll look into more in [part 3](https://fullstackopen.com/en/part3).

The thing termed AJAX is now so commonplace that it's taken for granted. The term has faded into oblivion, and the new generation has not even heard of it.

## Single page app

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

## JavaScript-libraries

The sample app is done with so-called [vanilla JavaScript](https://www.freecodecamp.org/news/is-vanilla-javascript-worth-learning-absolutely-c2c67140ac34/), using only the DOM-API and JavaScript to manipulate the structure of the pages.

Instead of using JavaScript and the DOM-API only, different libraries containing tools that are easier to work with compared to the DOM-API are often used to manipulate pages. One of these libraries is the ever-so-popular [jQuery](https://jquery.com/).

jQuery was developed back when web applications mainly followed the traditional style of the server generating HTML pages, the functionality of which was enhanced on the browser side using JavaScript written with jQuery. One of the reasons for the success of jQuery was its so-called cross-browser compatibility. The library worked regardless of the browser or the company that made it, so there was no need for browser-specific solutions. Nowadays using jQuery is not as justified given the advancement of JavaScript, and the most popular browsers generally support basic functionalities well.

The rise of the single-page app brought several more "modern" ways of web development than jQuery. The favorite of the first wave of developers was [BackboneJS](http://backbonejs.org/). After its [launch](https://github.com/angular/angular.js/blob/master/CHANGELOG.md#100rc1-moir%C3%A9-vision-2012-03-13) in 2012, Google's [AngularJS](https://angularjs.org/) quickly became almost the de facto standard of modern web development.

However, the popularity of Angular plummeted in October 2014 after the [Angular team announced that support for version 1 will end](https://web.archive.org/web/20151208002550/https://jaxenter.com/angular-2-0-announcement-backfires-112127.html), and that Angular 2 will not be backwards compatible with the first version. Angular 2 and the newer versions have not received too warm of a welcome.

Currently, the most popular tool for implementing the browser-side logic of web applications is Facebook's [React](https://react.dev/) library. During this course, we will get familiar with React and the [Redux](https://github.com/reactjs/redux) library, which are frequently used together.

The status of React seems strong, but the world of JavaScript is ever-changing. For example, recently a newcomer - [VueJS](https://vuejs.org/) - has been capturing some interest.

## Full-stack web development

What does the name of the course, _Full stack web development_, mean? Full stack is a buzzword that everyone talks about, but no one knows what it means. Or at least, there is no agreed-upon definition for the term.

Practically all web applications have (at least) two "layers": the browser, being closer to the end-user, is the top layer, and the server the bottom one. There is often also a database layer below the server. We can therefore think of the _architecture_ of a web application as a _stack_ of layers.

Often, we also talk about the [frontend and the backend](https://en.wikipedia.org/wiki/Front_and_back_ends). The browser is the frontend, and the JavaScript that runs on the browser is the frontend code. The server on the other hand is the backend.

In the context of this course, full-stack web development means that we focus on all parts of the application: the frontend, the backend, and the database. Sometimes the software on the server and its operating system are seen as parts of the stack, but we won't go into those.

We will code the backend with JavaScript, using the [Node.js](https://nodejs.org/en/) runtime environment. Using the same programming language on multiple layers of the stack gives full-stack web development a whole new dimension. However, it's not a requirement of full-stack web development to use the same programming language (JavaScript) for all layers of the stack.

It used to be more common for developers to specialize in one layer of the stack, for example, the backend. Technologies on the backend and the frontend were quite different. With the Full stack trend, it has become common for developers to be proficient in all layers of the application and the database. Oftentimes, full-stack developers must also have enough configuration and administration skills to operate their applications, for example, in the cloud.

## JavaScript fatigue

Full-stack web development is challenging in many ways. Things are happening in many places at once, and debugging is quite a bit harder than with regular desktop applications. JavaScript does not always work as you'd expect it to (compared to many other languages), and the asynchronous way its runtime environments work causes all sorts of challenges. Communicating on the web requires knowledge of the HTTP protocol. One must also handle databases and server administration and configuration. It would also be good to know enough CSS to make applications at least somewhat presentable.

The world of JavaScript develops fast, which brings its own set of challenges. Tools, libraries and the language itself are under constant development. Some are starting to get tired of the constant change, and have coined a term for it: _JavaScript fatigue_. See [How to Manage JavaScript Fatigue on auth0](https://auth0.com/blog/how-to-manage-javascript-fatigue/) or [JavaScript fatigue on Medium](https://medium.com/@ericclemmons/javascript-fatigue-48d4011b6fc4).

You will suffer from JavaScript fatigue yourself during this course. Fortunately for us, there are a few ways to smooth the learning curve, and we can start with coding instead of configuration. We can't avoid configuration completely, but we can merrily push ahead in the next few weeks while avoiding the worst of configuration hells.

## Exercises 0.1.-0.6.

The exercises are submitted via GitHub, and by marking the exercises as done in the "my submissions" tab of the [submission system](https://studies.cs.helsinki.fi/stats/courses/fullstackopen).

You can submit all of the exercises into the same repository, or use multiple different repositories. If you submit exercises from different parts into the same repository, name your directories well. If you use a private repository to submit the exercises, add _mluukkai_ as a collaborator to it.

One good way to name the directories in your submission repository is as follows:

```text
part0
part1
  courseinfo
  unicafe
  anecdotes
part2
  courseinfo
  phonebook
  countries
```

So, each part has its own directory, which contains a directory for each exercise set (like the unicafe exercises in part 1).

The exercises are submitted **one part at a time**. When you have submitted the exercises for a part, you can no longer submit any missed exercises for that part.

### 0.1: HTML

Review the basics of HTML by reading this tutorial from Mozilla: [HTML tutorial](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics).

_This exercise is not submitted to GitHub, it's enough to just read the tutorial_

### 0.2: CSS

Review the basics of CSS by reading this tutorial from Mozilla: [CSS tutorial](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics).

_This exercise is not submitted to GitHub, it's enough to just read the tutorial_

### 0.3: HTML forms

Learn about the basics of HTML forms by reading Mozilla's tutorial [Your first form](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Your_first_HTML_form).

_This exercise is not submitted to GitHub, it's enough to just read the tutorial_

### 0.4: New note diagram

In the section [Loading a page containing JavaScript - review](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#loading-a-page-containing-java-script-review), the chain of events caused by opening the page [https://studies.cs.helsinki.fi/exampleapp/notes](https://studies.cs.helsinki.fi/exampleapp/notes) is depicted as a [sequence diagram](https://www.geeksforgeeks.org/unified-modeling-language-uml-sequence-diagrams/)

The diagram was made as a GitHub Markdown-file using the [Mermaid](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)-syntax, as follows:

```text
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: the css file
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: the JavaScript file
    deactivate server

    Note right of browser: The browser starts executing the JavaScript code that fetches the JSON from the server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "HTML is easy", "date": "2023-1-1" }, ... ]
    deactivate server

    Note right of browser: The browser executes the callback function that renders the notes
```

**Create a similar diagram** depicting the situation where the user creates a new note on the page [https://studies.cs.helsinki.fi/exampleapp/notes](https://studies.cs.helsinki.fi/exampleapp/notes) by writing something into the text field and clicking the _Save_ button.

If necessary, show operations on the browser or on the server as comments on the diagram.

The diagram does not have to be a sequence diagram. Any sensible way of presenting the events is fine.

All necessary information for doing this, and the next two exercises, can be found in the text of [this part](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#forms-and-http-post). The idea of these exercises is to read the text once more and to think through what is going on there. Reading the application [code](https://github.com/mluukkai/example_app) is not necessary, but it is of course possible.

You can do the diagrams with any program, but perhaps the easiest and the best way to do diagrams is the [Mermaid](https://github.com/mermaid-js/mermaid#sequence-diagram-docs---live-editor) syntax that is now implemented in [GitHub](https://github.blog/2022-02-14-include-diagrams-markdown-files-mermaid/) Markdown pages!

### 0.5: Single page app diagram

Create a diagram depicting the situation where the user goes to the [single-page app](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#single-page-app) version of the notes app at [https://studies.cs.helsinki.fi/exampleapp/spa](https://studies.cs.helsinki.fi/exampleapp/spa).

### 0.6: New note in Single page app diagram

Create a diagram depicting the situation where the user creates a new note using the single-page version of the app.

This was the last exercise, and it's time to push your answers to GitHub and mark the exercises as done in the [submission system](https://studies.cs.helsinki.fi/stats/courses/fullstackopen).
