---
source: https://fullstackopen.com/en/part0/fundamentals_of_web_apps
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Fundamentals of Web apps

Before we start programming, we will go through some principles of web development by examining an example application at [https://studies.cs.helsinki.fi/exampleapp](https://studies.cs.helsinki.fi/exampleapp).

The application exists only to demonstrate some basic concepts of the course, and is, by no means, an example of _how_ a modern web application should be made. On the contrary, it demonstrates some old techniques of web development, which could even be considered _bad practices_ nowadays.

Code will conform to contemporary best practices from [part 1](https://fullstackopen.com/en/part1) onwards.

Open the [example application](https://studies.cs.helsinki.fi/exampleapp) in your browser. Sometimes this takes a while.

The course material was done with and adapted for the Chrome browser.

**The 1st rule of web development**: Always keep the Developer Console open on your web browser. On macOS, open the console by pressing _fn_-_F12_ or _option-cmd-i_ simultaneously. On Windows or Linux, open the console by pressing _Fn_-_F12_ or _ctrl-shift-i_ simultaneously. The console can also be opened via the [context menu](https://en.wikipedia.org/wiki/Menu_key).

Remember to _always_ keep the Developer Console open when developing web applications.

The console looks like this:

![A screenshot of the developer tools open in a browser](https://fullstackopen.com/static/aaaefdadeccea5768728b3cdd41fd8f2/5a190/1e.png)

Make sure that the _Network_ tab is open, and check the _Disable cache_ option as shown. _Preserve log_ can also be useful (it saves the logs printed by the application when the page is reloaded) as well as "Hide extension URLs"(hides requests of any extensions installed in the browser, not shown in the picture above).

**NB:** The most important tab is the _Console_ tab. However, in this introduction, we will be using the _Network_ tab quite a bit.
