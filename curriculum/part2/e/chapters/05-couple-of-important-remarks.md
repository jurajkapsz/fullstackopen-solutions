---
source: https://fullstackopen.com/en/part2/adding_styles_to_react_app
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Couple of important remarks

At the end of this part there are a few more challenging exercises. At this stage, you can skip the exercises if they are too much of a headache, we will come back to the same themes again later. The material is worth reading through in any case.

We have done one thing in our app that is masking away a very typical source of error.

We set the state _notes_ to have initial value of an empty array:

```js
const App = () => {
  const [notes, setNotes] = useState([]);

  // ...
};
```

This is a pretty natural initial value since the notes are a set, that is, there are many notes that the state will store.

If the state were only saving "one thing", a more appropriate initial value would be _null_ denoting that there is _nothing_ in the state at the start. Let's see what happens if we use this initial value:

```js
const App = () => {
  const [notes, setNotes] = useState(null);
  // ...
};
```

The app breaks down:

![console typerror cannot read properties of null via map from App](https://fullstackopen.com/static/77d012a4fac919f86bf4f599f72a7d03/5a190/31a.png)

The error message gives the reason and location for the error. The code that caused the problems is the following:

```js
// notesToShow gets the value of notes
const notesToShow = showAll ? notes : notes.filter((note) => note.important);

// ...

{
  notesToShow.map((note) => <Note key={note.id} note={note} />);
}
```

The error message is

```bash
Cannot read properties of null (reading 'map')
```

The variable _notesToShow_ is first assigned the value of the state _notes_ and then the code tries to call method _map_ to a nonexisting object, that is, to _null_.

What is the reason for that?

The effect hook uses the function _setNotes_ to set _notes_ to have the notes that the backend is returning:

```js
useEffect(() => {
  noteService.getAll().then((initialNotes) => {
    setNotes(initialNotes);
  });
}, []);
```

However the problem is that the effect is executed only _after the first render_. And because _notes_ has the initial value of null:

```js
const App = () => {
  const [notes, setNotes] = useState(null);
  // ...
};
```

on the first render the following code gets executed:

```js
notesToShow = notes;

// ...

notesToShow.map((note) => {
  //...
});
```

and this blows up the app since we can not call method _map_ of the value _null_.

When we set _notes_ to be initially an empty array, there is no error since it is allowed to call _map_ to an empty array.

So, the initialization of the state "masked" the problem that is caused by the fact that the data is not yet fetched from the backend.

Another way to circumvent the problem is to use _conditional rendering_ and return null if the component state is not properly initialized:

```js
const App = () => {
  const [notes, setNotes] = useState(null); // ...

  useEffect(() => {
    noteService.getAll().then((initialNotes) => {
      setNotes(initialNotes);
    });
  }, []);

  // do not render anything if notes is still null
  if (!notes) {
    return null;
  }
  // ...
};
```

So on the first render, nothing is rendered. When the notes arrive from the backend, the effect used function _setNotes_ to set the value of the state _notes_. This causes the component to be rendered again, and at the second render, the notes get rendered to the screen.

The method based on conditional rendering is suitable in cases where it is impossible to define the state so that the initial rendering is possible.

The other thing that we still need to have a closer look at is the second parameter of the useEffect:

```js
useEffect(() => {
  noteService.getAll().then((initialNotes) => {
    setNotes(initialNotes);
  });
}, []);
```

The second parameter of _useEffect_ is used to [specify how often the effect is run](https://react.dev/reference/react/useEffect#parameters). The principle is that the effect is always executed after the first render of the component _and_ when the value of the second parameter changes.

If the second parameter is an empty array _\[\]_, its content never changes and the effect is only run after the first render of the component. This is exactly what we want when we are initializing the app state from the server.

However, there are situations where we want to perform the effect at other times, e.g. when the state of the component changes in a particular way.

Consider the following simple application for querying currency exchange rates from the [Exchange rate API](https://www.exchangerate-api.com/):

```js
import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [value, setValue] = useState("");
  const [rates, setRates] = useState({});
  const [currency, setCurrency] = useState(null);

  useEffect(() => {
    console.log("effect run, currency is now", currency);

    // skip if currency is not defined
    if (currency) {
      console.log("fetching exchange rates...");
      axios
        .get(`https://open.er-api.com/v6/latest/${currency}`)
        .then((response) => {
          setRates(response.data.rates);
        });
    }
  }, [currency]);

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  const onSearch = (event) => {
    event.preventDefault();
    setCurrency(value);
  };

  return (
    <div>
      <form onSubmit={onSearch}>
        currency: <input value={value} onChange={handleChange} />
        <button type="submit">exchange rate</button>
      </form>
      <pre>{JSON.stringify(rates, null, 2)}</pre>
    </div>
  );
};

export default App;
```

The user interface of the application has a form, in the input field of which the name of the desired currency is written. If the currency exists, the application renders the exchange rates of the currency to other currencies:

![browser showing currency exchange rates with eur typed and console saying fetching exchange rates](https://fullstackopen.com/static/64e557ce874775859acba65ed012afb4/5a190/32new.png)

The application sets the name of the currency entered to the form to the state _currency_ at the moment the button is pressed.

When the _currency_ gets a new value, the application fetches its exchange rates from the API in the effect function:

```js
const App = () => {
  // ...
  const [currency, setCurrency] = useState(null);

  useEffect(() => {
    console.log("effect run, currency is now", currency);

    // skip if currency is not defined
    if (currency) {
      console.log("fetching exchange rates...");
      axios
        .get(`https://open.er-api.com/v6/latest/${currency}`)
        .then((response) => {
          setRates(response.data.rates);
        });
    }
  }, [currency]); // ...
};
```

The useEffect hook now has _\[currency\]_ as the second parameter. The effect function is therefore executed after the first render, and _always_ after the dependency array as its second parameter _\[currency\]_ changes. That is, when the state _currency_ gets a new value, the content of the dependency array changes and the effect function is executed.

It is natural to choose _null_ as the initial value for the variable _currency_, because _currency_ represents a single item. The initial value _null_ indicates that there is nothing in the state yet, and it is also easy to check with a simple if statement whether a value has been assigned to the variable. The effect has the following condition

```js
if (currency) {
  // exchange rates are fetched
}
```

which prevents requesting the exchange rates just after the first render when the variable _currency_ still has the initial value, i.e. a _null_ value.

So if the user writes e.g. _eur_ in the search field, the application uses Axios to perform an HTTP GET request to the address [https://open.er-api.com/v6/latest/eur](https://open.er-api.com/v6/latest/eur) and stores the response in the _rates_ state.

When the user then enters another value in the search field, e.g. _usd_, the effect function is executed again and the exchange rates of the new currency are requested from the API.

The way presented here for making API requests might seem a bit awkward. This particular application could have been made completely without using the useEffect, by making the API requests directly in the form submit handler function:

```js
const onSearch = (event) => {
  event.preventDefault();
  axios.get(`https://open.er-api.com/v6/latest/${value}`).then((response) => {
    setRates(response.data.rates);
  });
};
```

However, there are situations where that technique would not work. For example, you _might_ encounter one such a situation in the exercise 2.20 where the use of useEffect could provide a solution. Note that this depends quite much on the approach you selected, e.g. the model solution does not use this trick.
