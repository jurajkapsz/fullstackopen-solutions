---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Do not render objects

Consider an application that prints the names and ages of our friends on the screen:

```js
const App = () => {
  const friends = [
    { name: "Peter", age: 4 },
    { name: "Maya", age: 10 },
  ];

  return (
    <div>
      <p>{friends[0]}</p>
      <p>{friends[1]}</p>
    </div>
  );
};

export default App;
```

However, nothing appears on the screen. I've been trying to find a problem in the code for 15 minutes, but I can't figure out where the problem could be.

I finally remember the promise we made

> _I promise to keep the console open all the time during this course, and for the rest of my life when I'm doing web development_

The console screams in red:

![devtools showing error with highlight around "Objects are not valid as a React child"](https://fullstackopen.com/static/fdcc65efff174e0c0ce15bf636c4cd1c/5a190/34new.png)

The core of the problem is _Objects are not valid as a React child_, i.e. the application tries to render _objects_ and it fails again.

The code tries to render the information of one friend as follows

```js
<p>{friends[0]}</p>
```

and this causes a problem because the item to be rendered in the braces is an object.

```js
{ name: 'Peter', age: 4 }
```

In React, the individual things rendered in braces must be primitive values, such as numbers or strings.

The fix is ​​as follows

```js
const App = () => {
  const friends = [
    { name: "Peter", age: 4 },
    { name: "Maya", age: 10 },
  ];

  return (
    <div>
      <p>
        {friends[0].name} {friends[0].age}
      </p>
      <p>
        {friends[1].name} {friends[1].age}
      </p>
    </div>
  );
};

export default App;
```

So now the friend's name is rendered separately inside the curly braces

```js
{
  friends[0].name;
}
```

and age

```js
{
  friends[0].age;
}
```

After correcting the error, you should clear the console error messages by pressing 🚫 and then reload the page content and make sure that no error messages are displayed.

A small additional note to the previous one. React also allows arrays to be rendered _if_ the array contains values ​​that are eligible for rendering (such as numbers or strings). So the following program would work, although the result might not be what we want:

```js
const App = () => {
  const friends = ["Peter", "Maya"];

  return (
    <div>
      <p>{friends}</p>
    </div>
  );
};
```

In this part, it is not even worth trying to use the direct rendering of the tables, we will come back to it in the next part.
