---
source: https://fullstackopen.com/en/part3/validation_and_es_lint
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Running the Linter

Inspecting and validating a file like _index.js_ can be done with the following command:

```bash
npx eslint index.js
```

It is recommended to create a separate _npm script_ for linting:

```json
{
  // ...
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js",
    "test": "echo \"Error: no test specified\" && exit 1",
    "lint": "eslint ." // +
    // ...
  }
  // ...
}
```

Now the _npm run lint_ command will check every file in the project.

Files in the _dist_ directory also get checked when the command is run. We do not want this to happen, and we can accomplish this by adding an object with the [ignores](https://eslint.org/docs/latest/use/configure/ignore) property that specifies an array of directories and files we want to ignore.

```js
// ...
export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    // ...
  },
  {
    ignores: ["dist/**"],
  }, // +
];
```

This causes the entire _dist_ directory to not be checked by ESlint.

Lint has quite a lot to say about our code:

![terminal output of ESlint errors](https://fullstackopen.com/static/cdf7d27db507f48c4ab9f7bd59f8071f/5a190/53ea.png)

A better alternative to executing the linter from the command line is to configure an _eslint-plugin_ to the editor, that runs the linter continuously. By using the plugin you will see errors in your code immediately. You can find more information about the Visual Studio ESLint plugin [here](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint).

The VS Code ESlint plugin will underline style violations with a red line:

![Screenshot of vscode ESlint plugin showing errors](https://fullstackopen.com/static/64cf2fbae36000083aa1e48292aed8f2/5a190/54a.png)

This makes errors easy to spot and fix right away.
