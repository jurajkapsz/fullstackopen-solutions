---
source: https://fullstackopen.com/en/part5/react_router_ui_frameworks
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Exercises 5.24–5.28.

### 5.24: routed blogs, step1

Add React Router to the blogs application so that clicking the links in the navigation bar allows you to control which view is displayed.

At the root of the application, i.e., the path _/_, a list of all blogs is displayed:

![fullstack content](https://fullstackopen.com/static/09c12c438413d9e05bfd9e4bee2c84b9/5a190/l1.png)

The path _/login_ allows users to log in

![fullstack content](https://fullstackopen.com/static/a9fabdd6738643b684137bb26348303d/5a190/l2.png)

If the user is logged in, a logout button appears in the navigation bar:

![fullstack content](https://fullstackopen.com/static/47c6b7d5b0f63799b0373614965ae441/5a190/l3.png)

After logging in and out, the user should be directed to the page that lists all blogs.

At this stage, you don't need to worry about creating blogs yet.

### 5.25: routed blogs, step2

Implement a view in the application that displays information for a single blog post:

![fullstack content](https://fullstackopen.com/static/475e9e16df6f06a765d788613f64c042/5a190/l5.png)

Users navigate to the single blog post view from the blog list:

![fullstack content](https://fullstackopen.com/static/a9801a9bc4229b448fa3c08dea2486f6/5a190/l4.png)

Make sure that the "Like" feature for blogs still works! Also modify the functionality so that only logged-in users can "Like" a blog.

### 5.26: routed blogs, step3

Create a new view for creating a new blog, which logged-in users can access via the navigation:

![fullstack content](https://fullstackopen.com/static/e93ca3eba3730bca5e341905e1dd8fd1/5a190/l6.png)

Adding a new blog and deleting an existing blog should redirect the user to the all blogs view

### 5.27: routed blogs, step4

The app's usability and appearance are now better than before. Unfortunately, some of the tests have broken.

Now modify the tests for the single blog view created in Vitest as follows

- Blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed

- Authenticated users who are not the blog's creator are shown only the like button

- The blog's creator is also shown the delete button

### 5.28: routed blogs, step5

Next up is fixing the end-to-end tests created with Playwright. The tests we wrote earlier are completely broken, and we'll have to make major changes to them.

Create tests for the following scenarios:

- Login succeeds with the correct username/password combination

- Login fails if the username/password is incorrect

- A logged-in user can create a blog

- A logged-in user can like blogs

- A logged-in user can delete a blog

So, sorting blogs by likes is not being tested right now.
