---
source: https://fullstackopen.com/en/part2/altering_data_in_server
authors: Matti Luukkainen, https://github.com/mluukkai
license: Creative Commons BY-NC-SA 3.0
---

# Altering data in server

When creating notes in our application, we would naturally want to store them in some backend server. The [json-server](https://github.com/typicode/json-server) package claims to be a so-called REST or RESTful API in its documentation:

> _Get a full fake REST API with zero coding in less than 30 seconds (seriously)_

The json-server does not exactly match the description provided by the textbook [definition](https://en.wikipedia.org/wiki/Representational_state_transfer) of a REST API, but neither do most other APIs claiming to be RESTful.

We will take a closer look at REST in the [next part](https://fullstackopen.com/en/part3) of the course. But it's important to familiarize ourselves at this point with some of the [conventions](https://en.wikipedia.org/wiki/REST#Applied_to_web_services) used by json-server and REST APIs in general. In particular, we will be taking a look at the conventional use of [routes](https://github.com/typicode/json-server#routes), aka URLs and HTTP request types, in REST.
