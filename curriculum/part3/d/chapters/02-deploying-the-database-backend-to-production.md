---
source: https://fullstackopen.com/en/part3/validation_and_es_lint
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Deploying the database backend to production

The application should work almost as-is in Fly.io/Render. We do not have to generate a new production build of the frontend since changes thus far were only on our backend.

The environment variables defined in dotenv will only be used when the backend is not in _production mode_, i.e. Fly.io or Render.

For production, we have to set the database URL in the service that is hosting our app.

In Fly.io that is done _fly secrets set_:

```bash
fly secrets set MONGODB_URI='mongodb+srv://fullstack:thepasswordishere@cluster0.a5qfl.mongodb.net/noteApp?retryWrites=true&w=majority'
```

When the app is being developed, it is more than likely that something fails. Eg. when I deployed my app for the first time with the database, not a single note was seen:

![browser showing no notes appearing](https://fullstackopen.com/static/ba06b14a502f7da32b06c9cd2e79f97b/5a190/fly-problem1.png)

The network tab of the browser console revealed that fetching the notes did not succeed, the request just remained for a long time in the _pending_ state until it failed with status code 502.

The browser console has to be open _all the time!_

It is also vital to follow continuously the server logs. The problem became obvious when the logs were opened with _fly logs_:

![fly.io server log showing connecting to undefined](https://fullstackopen.com/static/92ac2c6e2e4d0f84bb7a5a5317708d75/5a190/fly-problem3.png)

The database url was _undefined_, so the command _fly secrets set MONGODB_URI_ was forgotten.

You will also need to whitelist the fly.io app's IP address in MongoDB Atlas. If you don't MongoDB will refuse the connection.

Sadly, fly.io does not provide you a dedicated IPv4 address for your app, so you will need to allow all IP addresses in MongoDB Atlas.

When using Render, the database url is given by defining the proper env in the dashboard:

![render dashboard showing the MONGODB_URI env variable](https://fullstackopen.com/static/ae7c73092becbbef8aa45299e9b8fbcd/5a190/render-env.png)

The Render Dashboard shows the server logs:

![render dashboard with arrow pointing to server running on port 10000](https://fullstackopen.com/static/798d2488fb450327abf2b6729faaaeec/5a190/r7.png)

You can find the code for our current application in its entirety in the _part3-6_ branch of [this GitHub repository](https://github.com/fullstack-hy2020/part3-notes-backend/tree/part3-6).
