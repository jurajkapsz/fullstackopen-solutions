---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Node.js and Express

In this part, our focus shifts towards the backend: that is, towards implementing functionality on the server side of the stack.

We will be building our backend on top of [NodeJS](https://nodejs.org/en/), which is a JavaScript runtime based on Google's [Chrome V8](https://developers.google.com/v8/) JavaScript engine.

This course material was written with version _v22.3.0_ of Node.js. Please make sure that your version of Node is at least as new as the version used in the material (you can check the version by running _node -v_ in the command line).

As mentioned in [part 1](https://fullstackopen.com/en/part1/java_script), browsers don't yet support the newest features of JavaScript, and that is why the code running in the browser must be _transpiled_ with e.g. [babel](https://babeljs.io/). The situation with JavaScript running in the backend is different. The newest version of Node supports a large majority of the latest features of JavaScript, so we can use the latest features without having to transpile our code.

Our goal is to implement a backend that will work with the notes application from [part 2](https://fullstackopen.com/en/part2/). However, let's start with the basics by implementing a classic "hello world" application.

**Notice** that the applications and exercises in this part are not all React applications, and we will not use the _create vite@latest -- --template react_ utility for initializing the project for this application.

We had already mentioned [npm](https://fullstackopen.com/en/part2/getting_data_from_server#npm) back in part 2, which is a tool used for managing JavaScript packages. In fact, npm originates from the Node ecosystem.

Let's navigate to an appropriate directory, and create a new template for our application with the _npm init_ command. We will answer the questions presented by the utility, and the result will be an automatically generated _package.json_ file at the root of the project that contains information about the project.

```json
{
  "name": "backend",
  "version": "0.0.1",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "Matti Luukkainen",
  "license": "MIT"
}
```

The file defines, for instance, that the entry point of the application is the _index.js_ file.

Let's make a small change to the _scripts_ object by adding a new script command.

```json
{
  // ...
  "scripts": {
    "start": "node index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  }
  // ...
}
```

Next, let's create the first version of our application by adding an _index.js_ file to the root of the project with the following code:

```js
console.log("hello world");
```

We can run the program directly with Node from the command line:

```bash
node index.js
```

Or we can run it as an [npm script](https://docs.npmjs.com/misc/scripts):

```bash
npm start
```

The _start_ npm script works because we defined it in the _package.json_ file:

```json
{
  // ...
  "scripts": {
    "start": "node index.js", // +
    "test": "echo \"Error: no test specified\" && exit 1"
  }
  // ...
}
```

Even though the execution of the project works when it is started by calling _node index.js_ from the command line, it's customary for npm projects to execute such tasks as npm scripts.

By default, the _package.json_ file also defines another commonly used npm script called _npm test_. Since our project does not yet have a testing library, the _npm test_ command simply executes the following command:

```bash
echo "Error: no test specified" && exit 1
```
