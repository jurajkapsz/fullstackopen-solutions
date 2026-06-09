---
source: https://fullstackopen.com/en/part3/deploying_app_to_internet
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Application to the Internet

Now that the whole stack is ready, let's move our application to Internet.

There is an ever-growing number of services that can be used to host an app on the internet. The developer-friendly services like PaaS (i.e. Platform as a Service) take care of installing the execution environment (eg. Node.js) and could also provide various services such as databases.

For a decade, [Heroku](http://heroku.com) was dominating the PaaS scene. Unfortunately the free tier Heroku ended at 27th November 2022. This is very unfortunate for many developers, especially students. Heroku is still very much a viable option if you are willing to spend some money. They also have [a student program](https://www.heroku.com/students) that provides some free credits.

We are now introducing two services [Fly.io](https://fly.io/) and [Render](https://render.com/). Fly.io offers more flexibility as a service, but it has also recently become paid. Render offers some free compute time, so if you want to complete the course without costs, choose Render. Setting up Render might also be easier in some cases, as Render does not require any installations on your own machine.

There are also some other free hosting options that work well for this course, at least for all parts other than part 11 (CI/CD) which might have one tricky exercise for other platforms.

Some course participants have also used the following services:

- [Replit](https://replit.com)
- [CodeSandBox](https://codesandbox.io)

If you know easy-to-use and free services for hosting NodeJS, please let us know!

For both Fly.io and Render, we need to change the definition of the port our application uses at the bottom of the _index.js_ file in the backend like so:

```js
const PORT = process.env.PORT || 3001; // +

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

Now we are using the port defined in the [environment variable](https://en.wikipedia.org/wiki/Environment_variable) _PORT_ or port 3001 if the environment variable _PORT_ is undefined. It is possible to configure the application port based on the environment variable both in Fly.io and in Render.

## Fly.io

_Note that you may need to give your credit card number to Fly.io!_

If you decide to use [Fly.io](https://fly.io/) begin by installing their flyctl executable following [this guide](https://fly.io/docs/hands-on/install-flyctl/). After that, you should [create a Fly.io account](https://fly.io/docs/hands-on/sign-up/).

Start by [authenticating](https://fly.io/docs/hands-on/sign-in/) via the command line with the command

```bash
fly auth login
```

Note if the command _fly_ does not work on your machine, you can try the longer version _flyctl_. Eg. on MacOS, both forms of the command work.

_If you do not get the flyctl to work in your machine, you could try Render (see next section), it does not require anything to be installed in your machine._

Initializing an app happens by running the following command in the root directory of the app

```bash
fly launch --no-deploy
```

Give the app a name or let Fly.io auto-generate one. Pick a region where the app will be run. Do not create a Postgres database for the app and do not create an Upstash Redis database, since these are not needed.

Fly.io creates a file _fly.toml_ in the root of your app where we can configure it. To get the app up and running we _might_ need to do a small addition to the configuration:

```bash
[build]

[env]
  PORT = "3001" # add this

[http_service]
  internal_port = 3001 # ensure that this is same as PORT
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0
  processes = ["app"]
```

We have now defined in the part [env] that environment variable PORT will get the correct port (defined in part [http_service]) where the app should create the server.

We are now ready to deploy the app to the Fly.io servers. That is done with the following command:

```bash
fly deploy
```

If all goes well, the app should now be up and running. You can open it in the browser with the command

```bash
fly apps open
```

A particularly important command is _fly logs_. This command can be used to view server logs. It is best to keep logs always visible!

**Note:** Fly may create 2 machines for your app, if it does then the state of the data in your app will be inconsistent between requests, i.e. you would have two machines each with its own notes variable, you could POST to one machine then your next GET could go to another machine. You can check the number of machines by using the command "$ fly scale show", if the COUNT is greater than 1 then you can enforce it to be 1 with the command "$ fly scale count 1". The machine count can also be checked on the dashboard.

**Note:** In some cases (the cause is so far unknown) running Fly.io commands especially on Windows WSL (Windows Subsystem for Linux) has caused problems. If the following command just hangs

```bash
flyctl ping -o personal
```

your computer can not for some reason connect to Fly.io. If this happens to you, [this](https://github.com/fullstack-hy2020/misc/blob/master/fly_io_problem.md) describes one possible way to proceed.

If the output of the below command looks like this:

```bash
$ flyctl ping -o personal
35 bytes from fdaa:0:8a3d::3 (gateway), seq=0 time=65.1ms
35 bytes from fdaa:0:8a3d::3 (gateway), seq=1 time=28.5ms
35 bytes from fdaa:0:8a3d::3 (gateway), seq=2 time=29.3ms
...
```

then there are no connection problems!

Whenever you make changes to the application, you can take the new version to production with a command

```bash
fly deploy
```

## Render

_Note that you may need to give your credit card number to Render!_

The following assumes that the [sign in](https://dashboard.render.com/) has been made with a GitHub account.

After signing in, let us create a new "web service":

![Image showing the option to create a new Web Service](https://fullstackopen.com/static/918351e5ad479c327ac578c0743a0811/5a190/r1.png)

The app repository is then connected to Render:

![Image showing the application repository on Render.](https://fullstackopen.com/static/75040aae9bcb08b7aa53fd201ed900a9/5a190/r2.png)

The connection seems to require that the app repository is public.

Next we will define the basic configurations. If the app is _not_ at the root of the repository the _Root directory_ needs to be given a proper value:

![image showing the Root Directory field as optional](https://fullstackopen.com/static/8411e07f2b7ee2665f61341b7253e49f/5a190/r3.png)

After this, the app starts up in the Render. The dashboard tells us the app state and the url where the app is running:

![The top left corner of the image shows the status of the application and its URL](https://fullstackopen.com/static/4a478e6ef9229324ff606f2ada7b0b46/5a190/r4.png)

According to the [documentation](https://render.com/docs/deploys) every commit to GitHub should redeploy the app. For some reason this is not always working.

Fortunately, it is also possible to manually redeploy the app:

![Menu with the option to deploy latest commit highlighted](https://fullstackopen.com/static/b87d1b6ab7339294ad1f00453155e733/5a190/r5.png)

Also, the app logs can be seen in the dashboard:

![Image with the logs tab highlighted on the left corner. On the right side, the application logs](https://fullstackopen.com/static/798d2488fb450327abf2b6729faaaeec/5a190/r7.png)

We notice now from the logs that the app has been started in the port 10000. The app code gets the right port through the environment variable PORT so it is essential that the file _index.js_ has been updated in the backend as follows:

```js
const PORT = process.env.PORT || 3001; // +
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```
