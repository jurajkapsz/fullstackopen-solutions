---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Serving static files from the backend

One option for deploying the frontend is to copy the production build (the _dist_ directory) to the root of the backend directory and configure the backend to show the frontend's _main page_ (the file _dist/index.html_) as its main page.

We begin by copying the production build of the frontend to the root of the backend. With a Mac or Linux computer, the copying can be done from the frontend directory with the command

```bash
cp -r dist ../backend
```

If you are using a Windows computer, you may use either [copy](https://www.windows-commandline.com/windows-copy-command-syntax-examples/) or [xcopy](https://www.windows-commandline.com/xcopy-command-syntax-examples/) command instead. Otherwise, simply copy and paste.

The backend directory should now look as follows:

![bash screenshot of ls showing dist directory](https://fullstackopen.com/static/6148bf347bb9674c782d5dfc9bdd643b/5a190/27v.png)

To make Express show _static content_, the page _index.html_ and the JavaScript, etc., it fetches, we need a built-in middleware from Express called [static](http://expressjs.com/en/starter/static-files.html).

When we add the following amidst the declarations of middlewares

```js
app.use(express.static("dist"));
```

whenever Express gets an HTTP GET request it will first check if the _dist_ directory contains a file corresponding to the request's address. If a correct file is found, Express will return it.

Now HTTP GET requests to the address *www.serversaddress.com/index.html* or *www.serversaddress.com* will show the React frontend. GET requests to the address *www.serversaddress.com/api/notes* will be handled by the backend code.

Because of our situation, both the frontend and the backend are at the same address, we can declare _baseUrl_ as a [relative](https://www.w3.org/TR/WD-html40-970917/htmlweb.html#h-5.1.2) URL. This means we can leave out the part declaring the server.

```js
import axios from "axios";

const baseUrl = "/api/notes"; // +

const getAll = () => {
  const request = axios.get(baseUrl);
  return request.then((response) => response.data);
};

// ...
```

After the change, we have to create a new production build of the frontend and copy it to the root of the backend directory.

The application can now be used from the _backend_ address [http://localhost:3001](http://localhost:3001):

![Notes application in localhost:3001](https://fullstackopen.com/static/00b60846d754ead099038271e2e54ecc/5a190/28new.png)

Our application now works exactly like the [single-page app](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#single-page-app) example application we studied in part 0.

When we use a browser to go to the address [http://localhost:3001](http://localhost:3001), the server returns the _index.html_ file from the _dist_ directory. The contents of the file are as follows:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite + React</title>
    <script type="module" crossorigin src="/assets/index-5f6faa37.js"></script>
    <link rel="stylesheet" href="/assets/index-198af077.css" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

The file contains instructions to fetch a CSS stylesheet defining the styles of the application, and one _script_ tag that instructs the browser to fetch the JavaScript code of the application - the actual React application.

The React code fetches notes from the server address [http://localhost:3001/api/notes](http://localhost:3001/api/notes) and renders them to the screen. The communication between the server and the browser can be seen in the _Network_ tab of the developer console:

![Network tab of notes application on backend](https://fullstackopen.com/static/7e90543c1d9697b1058225a877364cb9/5a190/29new.png)

The setup that is ready for a product deployment looks as follows:

![diagram of deployment ready react app](https://fullstackopen.com/static/ee40b09299b5cbf969989a2ad320d198/db910/101.png)

Unlike when running the app in a development environment, everything is now in the same node/express-backend that runs in localhost:3001. When the browser goes to the page, the file _index.html_ is rendered. That causes the browser to fetch the production version of the React app. Once it starts to run, it fetches the json-data from the address localhost:3001/api/notes.
