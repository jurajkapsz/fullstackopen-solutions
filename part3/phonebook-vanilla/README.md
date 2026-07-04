# Phonebook backend vanilla Node.js version

Vanilla Node.js implementation of the [Phonebook backend exercises](https://fullstackopen.com/en/part3/node_js_and_express), including:

- **Code readability:** Focus on descriptive variable and function names, utilizing a flat code structure with unbranched `if` blocks and early returns.
- **Request routing:** HTTP `GET`, `POST`, `PUT` and `DELETE` requests with basic error handling and a default `404 Not Found` fallback.
- **Static files:** Not implemented in this vanilla Node.js version; the server only exposes the JSON API and `/info`.
- **Stream consumption:** Manual handling of incoming request streams with basic guardrails and error handling.
- **DRY response helper:** Refactored JSON response-sending logic into a helper function. I opted for a standard function definition rather than an arrow function to leverage hoisting, which, in my opinion, improves source code structure by placing minor implementation details after the main business logic.
- **Regex matching:** Implements route regex matching with route parameter parsing. I used `RegExp.prototype.exec()` instead of `String.prototype.match()` to make the subsequent usage of capture groups less error-prone.
- **Consistent error message formatting:** A unified format for all error messages to support versatile downstream consumption.
