---
source: https://fullstackopen.com/en/part2/adding_styles_to_react_app
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Exercises 2.16.-2.17.

## 2.16: Phonebook step 11

Use the [improved error message](https://fullstackopen.com/en/part2/adding_styles_to_react_app#improved-error-message) example from part 2 as a guide to show a notification that lasts for a few seconds after a successful operation is executed (a person is added or a number is changed):

![successful green added screenshot](https://fullstackopen.com/static/da9af454f06489ca6e7453150beda738/5a190/27e.png)

## 2.17\*: Phonebook step 12

Open your application in two browsers. **If you delete a person in browser 1** a short while before attempting to _change the person's phone number_ in browser 2, you will get the following error messages:

![error message 404 not found when changing multiple browsers](https://fullstackopen.com/static/be832524a82a387fb3adddda37eaa149/5a190/29b.png)

Fix the issue according to the example shown in [promise and errors](https://fullstackopen.com/en/part2/altering_data_in_server#promises-and-errors) in part 2. Modify the example so that the user is shown a message when the operation does not succeed. The messages shown for successful and unsuccessful events should look different:

![error message shown on screen instead of in console feature add-on](https://fullstackopen.com/static/dfc66f03514b3f013cf19ba1339ba34f/5a190/28e.png)

**Note** that even if you handle the exception, the first "404" error message is still printed to the console. But you should not see "Uncaught (in promise) Error".
