---
source: https://fullstackopen.com/en/part5/login_in_frontend
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Exercises 5.1.-5.4.

We will now create a frontend for the blog list backend we created in the last part. You can use [this application](https://github.com/fullstack-hy2020/bloglist-frontend) from GitHub as the base of your solution. You need to connect your backend with a proxy as shown in [part 3](https://fullstackopen.com/en/part3/deploying_app_to_internet#proxy).

It is enough to submit your finished solution. You can commit after each exercise, but that is not necessary.

The first few exercises revise everything we have learned about React so far. They can be challenging, especially if your backend is incomplete.
It might be best to use the backend that we marked as the answer for part 4.

While doing the exercises, remember all of the debugging methods we have talked about, especially keeping an eye on the console.

**Warning:** If you notice you are mixing in the _async/await_ and _then_ commands, it's 99.9% certain you are doing something wrong. Use either or, never both.

## 5.1: Blog List Frontend, step 1

Clone the application from [GitHub](https://github.com/fullstack-hy2020/bloglist-frontend) with the command:

```bash
git clone https://github.com/fullstack-hy2020/bloglist-frontend
```

_Remove the git configuration of the cloned application_

```bash
cd bloglist-frontend   // go to cloned repository
rm -rf .git
```

The application is started the usual way, but you have to install its dependencies first:

```bash
npm install
npm run dev
```

Implement login functionality to the frontend. The token returned with a successful login is saved to the application's state _user_.

If a user is not logged in, _only_ the login form is visible.

![browser showing visible login form only](https://fullstackopen.com/static/7974958a48f7a4e873550b1b85bd8cbd/5a190/4e.png)

If the user is logged-in, the name of the user and a list of blogs is shown.

![browser showing blogs and who is logged in](https://fullstackopen.com/static/62a606d23ac2c2c96918567b8a8c7b32/5a190/5e.png)

User details of the logged-in user do not have to be saved to the local storage yet.

**NB** You can implement the conditional rendering of the login form like this for example:

```jsx
  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>
        <form>
          //...
        </form>
      </div>
    )
  }

  return (
    <div>
      <h2>blogs</h2>
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
    </div>
  )
}
```

## 5.2: Blog List Frontend, step 2

Make the login 'permanent' by using the local storage. Also, implement a way to log out.

![browser showing logout button after logging in](https://fullstackopen.com/static/fa111e6eccf20340b5258c12553d2ea6/5a190/6e.png)

Ensure the browser does not remember the details of the user after logging out.

## 5.3: Blog List Frontend, step 3

Expand your application to allow a logged-in user to add new blogs:

![browser showing new blog form](https://fullstackopen.com/static/b9f4cf7f481e4f1358be610031afe219/5a190/7e.png)

## 5.4: Blog List Frontend, step 4

Implement notifications that inform the user about successful and unsuccessful operations at the top of the page. For example, when a new blog is added, the following notification can be shown:

![browser showing successful operation notification](https://fullstackopen.com/static/58838a80180d9d94fb4bc3673a8a67c0/5a190/8e.png)

Failed login can show the following notification:

![browser showing failed login attempt notification](https://fullstackopen.com/static/5f30f6f454735133b39d706a3fa7f9c1/5a190/9e.png)

The notifications must be visible for a few seconds. It is not compulsory to add colors.
