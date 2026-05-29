---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Document Object Model or DOM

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
