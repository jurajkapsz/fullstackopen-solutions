---
source: https://fullstackopen.com/en/part3/saving_data_to_mongo_db
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Saving data to MongoDB

Before we move into the main topic of persisting data in a database, we will take a look at a few different ways of debugging Node applications.

## Debugging Node applications

Debugging Node applications is slightly more difficult than debugging JavaScript running in your browser. Printing to the console is a tried and true method, and it's always worth doing. Some people think that more sophisticated methods should be used instead, but I disagree. Even the world's elite open-source developers [use](https://tenderlovemaking.com/2016/02/05/i-am-a-puts-debuggerer.html) this [method](https://swizec.com/blog/javascript-debugging-slightly-beyond-consolelog/).

### Visual Studio Code

The Visual Studio Code debugger can be useful in some situations. You can launch the application in debugging mode like this (in this and the next few images, the notes have a field _date_ which has been removed from the current version of the application):

![screenshot showing how to launch debugger in vscode](https://fullstackopen.com/static/b97b10a73a2a6404f05e73cc9eaff622/5a190/35x.png)

Note that the application shouldn't be running in another console, otherwise the port will already be in use.

**NB** A newer version of Visual Studio Code may have _Run_ instead of _Debug_. Furthermore, you may have to configure your _launch.json_ file to start debugging. This can be done by choosing _Add Configuration..._ on the drop-down menu, which is located next to the green play button and above _VARIABLES_ menu, and select _Run "npm start" in a debug terminal_. For more detailed setup instructions, visit Visual Studio Code's [Debugging documentation](https://code.visualstudio.com/docs/editor/debugging).

Below you can see a screenshot where the code execution has been paused in the middle of saving a new note:

![vscode screenshot of execution at a breakpoint](https://fullstackopen.com/static/feed4fe57ce10ff79881a5cbd155026b/5a190/36x.png)

The execution stopped at the _breakpoint_ in line 69. In the console, you can see the value of the _note_ variable. In the top left window, you can see other things related to the state of the application.

The arrows at the top can be used for controlling the flow of the debugger.

For some reason, I don't use the Visual Studio Code debugger a whole lot.

### Chrome dev tools

Debugging is also possible with the Chrome developer console by starting your application with the command:

```bash
node --inspect index.js
```

You can access the debugger by clicking the green icon - the node logo - that appears in the Chrome developer console:

![dev tools with green node logo icon](https://fullstackopen.com/static/98eea9ee4f184a484417314745f7422a/5a190/37.png)

The debugging view works the same way as it did with React applications. The _Sources_ tab can be used for setting breakpoints where the execution of the code will be paused.

![dev tools sources tab breakpoint and watch variables](https://fullstackopen.com/static/55e5f6c8afb83433a723a0da5c575a32/5a190/38eb.png)

All of the application's _console.log_ messages will appear in the _Console_ tab of the debugger. You can also inspect values of variables and execute your own JavaScript code.

![dev tools console tab showing note object typed in](https://fullstackopen.com/static/f4ab60bfb4c362e50561a48eb231a212/5a190/39ea.png)

### Question everything

Debugging Full Stack applications may seem tricky at first. Soon our application will also have a database in addition to the frontend and backend, and there will be many potential areas for bugs in the application.

When the application "does not work", we have to first figure out where the problem actually occurs. It's very common for the problem to exist in a place where you didn't expect it, and it can take minutes, hours, or even days before you find the source of the problem.

The key is to be systematic. Since the problem can exist anywhere, _you must question everything_, and eliminate all possibilities one by one. Logging to the console, Postman, debuggers, and experience will help.

When bugs occur, _the worst of all possible strategies_ is to continue writing code. It will guarantee that your code will soon have even more bugs, and debugging them will be even more difficult. The [Jidoka](https://leanscape.io/principles-of-lean-13-jidoka/) (stop and fix) principle from Toyota Production Systems is very effective in this situation as well.
