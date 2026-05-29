---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Running application logic in the browser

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
