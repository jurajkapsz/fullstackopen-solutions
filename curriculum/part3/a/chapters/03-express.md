---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Express

Implementing our server code directly with Node's built-in [http](https://nodejs.org/docs/latest-v18.x/api/http.html) web server is possible. However, it is cumbersome, especially once the application grows in size.

Many libraries have been developed to ease server-side development with Node, by offering a more pleasing interface to work with the built-in http module. These libraries aim to provide a better abstraction for general use cases we usually require to build a backend server. By far the most popular library intended for this purpose is [Express](http://expressjs.com).

Let's take Express into use by defining it as a project dependency with the command:

```bash
npm install express
```

The dependency is also added to our _package.json_ file:

```json
{
  // ...
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

The source code for the dependency is installed in the _node_modules_ directory located at the root of the project. In addition to Express, you can find a great number of other dependencies in the directory:

![ls command listing of dependencies in directory](https://fullstackopen.com/static/da4cca859c66e0bf7d064455a105ad49/5a190/4.png)

These are the dependencies of the Express library and the dependencies of all of its dependencies, and so forth. These are called the [transitive dependencies](https://lexi-lambda.github.io/blog/2016/08/24/understanding-the-npm-dependency-model/) of our project.

Version 5.1.0 of Express was installed in our project. What does the caret in front of the version number in _package.json_ mean?

```json
"express": "^5.1.0"
```

The versioning model used in npm is called [semantic versioning](https://docs.npmjs.com/about-semantic-versioning).

The caret in the front of _^5.1.0_ means that if and when the dependencies of a project are updated, the version of Express that is installed will be at least _5.1.0_. However, the installed version of Express can also have a larger _patch_ number (the last number), or a larger _minor_ number (the middle number). The major version of the library indicated by the first _major_ number must be the same.

We can update the dependencies of the project with the command:

```bash
npm update
```

Likewise, if we start working on the project on another computer, we can install all up-to-date dependencies of the project defined in _package.json_ by running this next command in the project's root directory:

```bash
npm install
```

If the _major_ number of a dependency does not change, then the newer versions should be [backwards compatible](https://en.wikipedia.org/wiki/Backward_compatibility). This means that if our application happened to use version 5.99.175 of Express in the future, then all the code implemented in this part would still have to work without making changes to the code. In contrast, the future 6.0.0 version of Express may contain changes that would cause our application to no longer work.
