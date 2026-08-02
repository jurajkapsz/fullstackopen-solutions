---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# React Router, UI frameworks

Our app's user interface is currently quite basic:

![fullstack content](https://fullstackopen.com/static/53f508c86f1c63f33ff66bc095dd84c9/5a190/u1.png)

We want to change that. Let's start with the app's navigation structure.

It is very common for web apps to have a navigation bar that allows users to switch between different views within the app. Our note-taking app could include a home page:

![fullstack content](https://fullstackopen.com/static/49d29e31757f3495aec34c7c934154ef/5a190/u6.png)

and a separate page for viewing notes:

![fullstack content](https://fullstackopen.com/static/37befe2014a595517dbff8088cd3d4f5/5a190/u7.png)

as well as a page for creating notes:

![fullstack content](https://fullstackopen.com/static/413aba82076132e28bf917dadba437e2/5a190/u8.png)

[In an old-school web application](https://fullstackopen.com/en/part0/fundamentals_of_web_apps#traditional-web-applications), switching between pages displayed by the application involved the browser sending a new HTTP GET request to the server and then rendering the HTML code returned by the server, which corresponded to the new view.

In single-page applications, however, you are actually on the same page the entire time, and JavaScript code executed in the browser creates the illusion of different "pages." If HTTP requests are made when changing views, they are used solely to fetch JSON-formatted data that may be required to display the new view.

An application with a navigation bar and multiple views would be easy to implement with React, for example, by having the application state _page_ remember which page the user is on, and rendering the correct view based on this:

```jsx
const App = () => {
  const [page, setPage] = useState("home");

  const toPage = (page) => (event) => {
    event.preventDefault();
    setPage(page);
  };

  const content = () => {
    if (page === "home") {
      return <Home />;
    } else if (page === "notes") {
      return <Notes />;
    } else if (page === "users") {
      return <Users />;
    }
  };

  return (
    <div>
      <div>
        <a href="" onClick={toPage("home")}>
          home
        </a>
        <a href="" onClick={toPage("notes")}>
          notes
        </a>
        <a href="" onClick={toPage("users")}>
          users
        </a>
      </div>

      {content()}
    </div>
  );
};
```

However, this method is not optimal: the website's URL remains the same even when you're on a different view. Each view should have its own URL, though, so that users can, for example, bookmark pages. Furthermore, the browser's back button does not work logically if the pages do not have their own addresses; that is, clicking the back button does not take you to the previously viewed view of the application but somewhere else entirely.
