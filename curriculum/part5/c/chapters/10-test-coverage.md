---
source: https://fullstackopen.com/en/part5/testing_react_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Test coverage

We can easily find out the [coverage](https://vitest.dev/guide/coverage.html#coverage) of our tests by running them with the command.

```bash
npm test -- --coverage
```

The first time you run the command, Vitest will ask you if you want to install the required library _@vitest/coverage-v8_. Install it, and run the command again:

![terminal output of test coverage](https://fullstackopen.com/static/b800a1b64a38e3f4bfa2bb6d3a61de85/5a190/18new.png)

A HTML report will be generated to the _coverage_ directory.
The report will tell us the lines of untested code in each component:

![HTML report of the test coverage](https://fullstackopen.com/static/a5e7804b23da304926d33350c309bb78/5a190/19newer.png)

Let's add the directory _coverage/_ to the _.gitignore_ file to exclude its contents from version control:

```text
//...

coverage/
```

You can find the code for our current application in its entirety in the _part5-8_ branch of [this GitHub repository](https://github.com/fullstack-hy2020/part2-notes-frontend/tree/part5-8).
