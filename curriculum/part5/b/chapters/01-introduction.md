---
source: https://fullstackopen.com/en/part5/props_children_and_component_refs
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# props.children and component refs

This section has been written using React 19, and some of the React features introduced in this chapter do not work with older versions of React. The earlier parts of the course were written using React version 18, so make sure that your project now has React version 19 installed.

You can check the _package.json_ file to verify that version 19 of the _react_ and _react-dom_ libraries are in use:

```json
{
  // ...
  "dependencies": {
    "axios": "^1.9.0",
    "react": "^19.1.0", // +
    "react-dom": "^19.1.0" // +
  }
  // ...
}
```

Also run the command _npm install_, which installs the dependencies according to the _package.json_ file. This is necessary if, for example, you cloned the example repository at an earlier stage of the course, when an older version of React was still in use.
