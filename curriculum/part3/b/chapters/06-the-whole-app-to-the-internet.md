---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# The whole app to the internet

After ensuring that the production version of the application works locally, we are ready to move the whole application to the selected host service.

**In the case of Fly.io** the new deployment is done with the command

```bash
fly deploy
```

**NOTE:** The _.dockerignore_ file in your project directory lists files not uploaded during deployment. The dist directory may be included by default. If that's the case, remove its reference from the .dockerignore file, ensuring your app is properly deployed.

**In the case of Render**, commit the changes, and push the code to GitHub again. Make sure the directory _dist_ is not ignored by git on the backend. A push to GitHub _might_ be enough. If the automatic deployment does not work, select the "manual deploy" from the Render dashboard.

The application works perfectly, except we haven't added the functionality for changing the importance of a note to the backend yet.

![screenshot of notes application](https://fullstackopen.com/static/7003b3eacf4ce56213d8be4bea2df167/5a190/30new.png)

_<strong>NOTE:</strong> changing the importance DOES NOT work yet since the backend has no implementation for it yet._

Our application saves the notes to a variable. If the application crashes or is restarted, all of the data will disappear.

The application needs a database. Before we introduce one, let's go through a few things.

The setup now looks like as follows:

![diagram of react app on fly.io](https://fullstackopen.com/static/cb4cbf3b34d7096b0de655cc6e114e18/5a190/102.png)

The node/express-backend now resides in the Fly.io/Render server. When the root address is accessed, the browser loads and executes the React app that fetches the json-data from the Fly.io/Render server.
