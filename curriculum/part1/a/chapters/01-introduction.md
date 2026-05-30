---
source: https://fullstackopen.com/en/part1/introduction_to_react
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Introduction to React

We will now start getting familiar with probably the most important topic of this course, namely the [React](https://react.dev/) library. Let's start by making a simple React application as well as getting to know the core concepts of React.

The easiest way to get started by far is by using a tool called [Vite](https://vitejs.dev/).

Let's create a new application using the _create-vite_ tool:

```bash
npm create vite@latest
```

Let's answer the questions presented by the tool as follows:

![create-vite tool selection view, where the project is named part1, the framework is React, the variant is JavaScript, and all other questions are answered with No](https://fullstackopen.com/static/818501c28c086c6ab3d6f2b9da77a6f6/5a190/1-create-vite.png)

We have now created an application named _part1_. The tool could have also installed the required dependencies and started the application automatically if we had answered "Yes" to the question "Install with npm and start now?" However, we will perform these steps manually so we can see how they are done.

Next, let's move into the application's directory and install the required libraries:

```bash
cd part1
npm install
```

The application is started as follows:

```bash
npm run dev
```

The console says that the application has started on localhost port 5173, i.e. the address [http://localhost:5173/](http://localhost:5173/):

![screenshot of the console running vite on localhost 5173](https://fullstackopen.com/static/351b69b3e5d9c096040fdffd9ba004c6/5a190/1-vite1.png)

Vite starts the application [by default](https://vitejs.dev/config/server-options.html#server-port) on port 5173. If it is not free, Vite uses the next free port number.

Open the browser and a text editor so that you can view the code as well as the webpage at the same time on the screen:

![screenshot of vite initial webpage and file structure on vs code](https://fullstackopen.com/static/69d2f3a26b31ab0723f4e119690005b0/5a190/1-vite4.png)

The code of the application resides in the _src_ folder. Let's simplify the default code such that the contents of the file main.jsx looks like this:

```js
import ReactDOM from "react-dom/client";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
```

and file _App.jsx_ looks like this

```js
const App = () => {
  return (
    <div>
      <p>Hello world</p>
    </div>
  );
};

export default App;
```

The files _App.css_ and _index.css_, and the directory _assets_ may be deleted as they are not needed in our application right now.
