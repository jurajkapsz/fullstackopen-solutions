---
source: https://fullstackopen.com/en/part5/login_in_frontend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Note on Using the Label Element

We used the [label](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label) element for the _input_ fields in the login form. The _input_ field for the username is placed inside the corresponding _label_ element:

```jsx
<div>
  <label>
    username
    <input
      type="text"
      value={username}
      onChange={({ target }) => setUsername(target.value)}
    />
  </label>
</div>
// ...
```

Why did we implement the form this way? Visually, the same result could be achieved with simpler code, without a separate _label_ element:

```jsx
<div>
  username
  <input
    type="text"
    value={username}
    onChange={({ target }) => setUsername(target.value)}
  />
</div>
// ...
```

The _label_ element is used in forms to describe and name _input_ fields. It provides a description for the input field, helping the user understand what information should be entered into each field. This description is programmatically linked to the corresponding input field, improving the form's accessibility.

This way, screen readers can read the field's name to the user when the input field is selected, and clicking on the label's text automatically focuses on the correct input field. Using the _label_ element with _input_ fields is always recommended, even if the same visual result could be achieved without it.

There are [several ways](https://react.dev/reference/react-dom/components/input#providing-a-label-for-an-input) to link a specific _label_ to an _input_ element. The easiest method is to place the _input_ element inside the corresponding _label_ element, as demonstrated in this material. This automatically associates the _label_ with the correct input field, requiring no additional configuration.
