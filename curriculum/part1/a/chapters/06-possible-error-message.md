---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Possible error message

If your project has React version 18 or earlier installed, you may receive the following error message at this point:

![screenshot of vs code showing eslint error: "name is missing in props validation"](https://fullstackopen.com/static/d0f3c768a0844c92d98335a23ab9d748/5a190/1-vite5.png)

It's not an actual error, but a warning caused by the [ESLint](https://eslint.org/) tool. You can silence the warning [react/prop-types](https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/prop-types.md) by adding to the file _eslint.config.js_ the next line

```js
export default [
  { ignores: ["dist"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    settings: { react: { version: "18.3" } },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      "react/jsx-no-target-blank": "off",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "react/prop-types": 0, // +
    },
  },
];
```

We will get to know ESLint in more detail [in part 3](https://fullstackopen.com/en/part3/validation_and_es_lint#lint).
