---
source: https://fullstackopen.com/en/part1/component_state_event_handlers
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Destructuring

Before we move forward, we will take a look at a small but useful feature of the JavaScript language that was added in the ES6 specification, that allows us to [destructure](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) values from objects and arrays upon assignment.

In our previous code, we had to reference the data passed to our component as _props.name_ and _props.age_. Of these two expressions, we had to repeat _props.age_ twice in our code.

Since _props_ is an object

```js
props = {
  name: "Arto Hellas",
  age: 35,
};
```

we can streamline our component by assigning the values of the properties directly into two variables _name_ and _age_ which we can then use in our code:

```js
const Hello = (props) => {
  const name = props.name; // +
  const age = props.age; // +
  const bornYear = () => new Date().getFullYear() - age; // +

  return (
    <div>
      <p>
        Hello {name}, you are {age} years old
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  );
};
```

Note that we've also utilized the more compact syntax for arrow functions when defining the _bornYear_ function. As mentioned earlier, if an arrow function consists of a single expression, then the function body does not need to be written inside of curly braces. In this more compact form, the function simply returns the result of the single expression.

To recap, the two function definitions shown below are equivalent:

```js
const bornYear = () => new Date().getFullYear() - age;

const bornYear = () => {
  return new Date().getFullYear() - age;
};
```

Destructuring makes the assignment of variables even easier since we can use it to extract and gather the values of an object's properties into separate variables:

```js
const Hello = (props) => {
  const { name, age } = props; // +
  const bornYear = () => new Date().getFullYear() - age;

  return (
    <div>
      <p>
        Hello {name}, you are {age} years old
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  );
};
```

When the object that we are destructuring has the values

```js
props = {
  name: "Arto Hellas",
  age: 35,
};
```

the expression _const { name, age } = props_ assigns the values 'Arto Hellas' to _name_ and 35 to _age_.

We can take destructuring a step further:

```js
const Hello = ({ name, age }) => {
  // +
  const bornYear = () => new Date().getFullYear() - age;

  return (
    <div>
      <p>
        Hello {name}, you are {age} years old
      </p>
      <p>So you were probably born in {bornYear()}</p>
    </div>
  );
};
```

The props that are passed to the component are now directly destructured into the variables, _name_ and _age_.

This means that instead of assigning the entire props object into a variable called _props_ and then assigning its properties to the variables _name_ and _age_

```js
const Hello = (props) => {
  const { name, age } = props
```

we assign the values of the properties directly to variables by destructuring the props object that is passed to the component function as a parameter:

```js
const Hello = ({ name, age }) => {
```
