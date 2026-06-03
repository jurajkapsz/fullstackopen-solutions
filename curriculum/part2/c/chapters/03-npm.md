---
source: https://fullstackopen.com/en/part2/getting_data_from_server
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# npm

Let's get back to the topic of fetching data from the server.

We could use the previously mentioned promise-based function [fetch](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch) to pull the data from the server. Fetch is a great tool. It is standardized and supported by all modern browsers (excluding IE).

That being said, we will be using the [axios](https://github.com/axios/axios) library instead for communication between the browser and server. It functions like fetch but is somewhat more pleasant to use. Another good reason to use Axios is that it helps us get familiar with adding external libraries, or _npm packages_, to React projects.

Nowadays, practically all JavaScript projects are defined using the node package manager, aka [npm](https://docs.npmjs.com/about-npm). The projects created using Vite also follow the npm format. A clear indicator that a project uses npm is the _package.json_ file located at the root of the project:

```json
{
  "name": "part2-notes-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.17.0",
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "eslint": "^9.17.0",
    "eslint-plugin-react": "^7.37.2",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.16",
    "globals": "^15.14.0",
    "vite": "^6.0.5"
  }
}
```

At this point, the _dependencies_ part is of most interest to us as it defines what _dependencies_, or external libraries, the project has.

We now want to use axios. Theoretically, we could define the library directly in the _package.json_ file, but it is better to install it from the command line.

```js
npm install axios
```

**NB _npm_-commands should always be run in the project root directory**, which is where the _package.json_ file can be found.

Axios is now included among the other dependencies:

```json
{
  "name": "part2-notes-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.7.9", # +
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  // ...
}
```

In addition to adding axios to the dependencies, the _npm install_ command also _downloaded_ the library code. As with other dependencies, the code can be found in the _node_modules_ directory located in the root. As one might have noticed, _node_modules_ contains a fair amount of interesting stuff.

Let's make another addition. Install _json-server_ as a development dependency (only used during development) by executing the command:

```js
npm install json-server --save-dev
```

and making a small addition to the _scripts_ part of the _package.json_ file:

```json
{
  // ...
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "server": "json-server -p 3001 db.json" # +
  },
}
```

We can now conveniently, without parameter definitions, start the json-server from the project root directory with the command:

```js
npm run server
```

We will get more familiar with the _npm_ tool in the [third part of the course](https://fullstackopen.com/en/part3).

**NB** The previously started json-server must be terminated before starting a new one; otherwise, there will be trouble:

![cannot bind to port 3001 error](https://fullstackopen.com/static/7f3c94f76fa1a5a1e55bf4dcd691d3e8/5a190/15b.png)

The red print in the error message informs us about the issue:

_Cannot bind to port 3001. Please specify another port number either through --port argument or through the json-server.json configuration file_

As we can see, the application is not able to bind itself to the [port](<https://en.wikipedia.org/wiki/Port_(computer_networking)>). The reason being that port 3001 is already occupied by the previously started json-server.

We used the command _npm install_ twice, but with slight differences:

```js
npm install axios
npm install json-server --save-dev
```

There is a fine difference in the parameters. _axios_ is installed as a runtime dependency of the application because the execution of the program requires the existence of the library. On the other hand, _json-server_ was installed as a development dependency (_--save-dev_), since the program itself doesn't require it. It is used for assistance during software development. There will be more on different dependencies in the next part of the course.
