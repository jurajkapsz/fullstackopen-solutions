const supertest = require("supertest");
const app = require("../app");

const api = supertest(app);

const BLOGS_API_URL = "/api/blogs";
const USERS_API_URL = "/api/users";
const LOGIN_API_URL = "/api/login";

const createLoggedInUser = async () => {
  const name = "name";
  const username = "username";
  const password = "password";

  const user = await api
    .post(USERS_API_URL)
    .send({ name, username, password })
    .expect(201);

  const loginResponse = await api
    .post(LOGIN_API_URL)
    .send({ username, password })
    .expect(200);

  return { ...user.body, token: loginResponse.body.token };
};

module.exports = {
  api,
  createLoggedInUser,
  BLOGS_API_URL,
  USERS_API_URL,
  LOGIN_API_URL,
};
