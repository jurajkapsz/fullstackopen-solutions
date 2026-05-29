---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Manipulating the document object from console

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
