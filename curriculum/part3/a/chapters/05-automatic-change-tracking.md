---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Automatic Change Tracking

If we change the application's code, we first need to stop the application from the console (_ctrl_ + _c_) and then restart it for the changes to take effect. Restarting feels cumbersome compared to React's smooth workflow, where the browser automatically updates when the code changes.

You can make the server track our changes by starting it with the _\--watch_ option:

```bash
node --watch index.js
```

Now, changes to the application's code will cause the server to restart automatically. Note that although the server restarts automatically, you still need to refresh the browser. Unlike with React, we do not have, nor could we have, a hot reload functionality that updates the browser in this scenario (where we return JSON data).

Let's define a custom _npm script_ in the _package.json_ file to start the development server:

```json
{
  // ..
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js", // +
    "test": "echo \"Error: no test specified\" && exit 1"
  }
  // ..
}
```

We can now start the server in development mode with the command

```bash
npm run dev
```

Unlike when running the _start_ or _test_ scripts, the command must include _run_.
