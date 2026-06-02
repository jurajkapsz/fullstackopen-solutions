---
source: https://fullstackopen.com/en/part2/rendering_a_collection_modules
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# console.log

**_What's the difference between an experienced JavaScript programmer and a rookie? The experienced one uses console.log 10-100 times more._**

Paradoxically, this seems to be true even though a rookie programmer would need _console.log_ (or any debugging method) more than an experienced one.

When something does not work, don't just guess what's wrong. Instead, log or use some other way of debugging.

**NB** As explained in part 1, when you use the command _console.log_ for debugging, don't concatenate things 'the Java way' with a plus. Instead of writing:

```js
console.log("props value is " + props);
```

separate the things to be printed with a comma:

```js
console.log("props value is", props);
```

If you concatenate an object with a string and log it to the console (like in our first example), the result will be pretty useless:

```js
props value is [object Object]
```

On the contrary, when you pass objects as distinct arguments separated by commas to _console.log_, like in our second example above, the content of the object is printed to the developer console as strings that are insightful.
If necessary, read more about [debugging React applications](https://fullstackopen.com/en/part1/a_more_complex_state_debugging_react_apps#debugging-react-applications).
