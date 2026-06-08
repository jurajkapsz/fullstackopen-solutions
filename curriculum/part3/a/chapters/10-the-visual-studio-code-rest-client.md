---
source: https://fullstackopen.com/en/part3/node_js_and_express
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# The Visual Studio Code REST client

If you use Visual Studio Code, you can use the VS Code [REST client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) plugin instead of Postman.

Once the plugin is installed, using it is very simple. We make a directory at the root of the application named _requests_. We save all the REST client requests in the directory as files that end with the _.rest_ extension.

Let's create a new _get_all_notes.rest_ file and define the request that fetches all notes.

![get all notes rest file with get request on notes](https://fullstackopen.com/static/9effbecbcd6ce412abb0f5d7a7abe26c/5a190/12ea.png)

By clicking the _Send Request_ text, the REST client will execute the HTTP request and the response from the server is opened in the editor.

![response from vs code from get request](https://fullstackopen.com/static/020d77753762560adace72272778e949/5a190/13new.png)
