---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# CSS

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
