---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Deploying app to internet

Next, let's connect the frontend we made in [part 2](https://fullstackopen.com/en/part2) to our own backend.

In the previous part, the frontend could ask for the list of notes from the json-server we had as a backend, from the address [http://localhost:3001/notes](http://localhost:3001/notes).
Our backend has a slightly different URL structure now, as the notes can be found at [http://localhost:3001/api/notes](http://localhost:3001/api/notes). Let's change the attribute **baseUrl** in the frontend notes app at _src/services/notes.js_ like so:

```js
import axios from "axios";

const baseUrl = "http://localhost:3001/api/notes"; // +

const getAll = () => {
  const request = axios.get(baseUrl);
  return request.then((response) => response.data);
};
// ...

export default { getAll, create, update };
```

Now frontend's GET request to [http://localhost:3001/api/notes](http://localhost:3001/api/notes) does not work for some reason:

![Get request showing error in dev tools](https://fullstackopen.com/static/da88e17cb078c89a6e7ba30d61fab0e6/5a190/3ae.png)

What's going on here? We can access the backend from a browser and from postman without any problems.
