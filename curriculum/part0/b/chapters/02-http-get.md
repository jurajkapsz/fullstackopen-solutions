---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# HTTP GET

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
