const { describe, test, beforeEach, after } = require("node:test");
const assert = require("node:assert");
const supertest = require("supertest");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const app = require("../app");
const User = require("../models/user");

const api = supertest(app);

const USERS_API_URL = "/api/users";
const LOGIN_API_URL = "/api/login";
const initialUsers = [
  {
    name: "User 1",
    username: "username1",
    password: "password1",
  },
  {
    name: "User 2",
    username: "username2",
    password: "password2",
  },
  {
    name: "User 3",
    username: "username3",
    password: "password3",
  },
];

beforeEach(async () => {
  await User.deleteMany({});
  await User.insertMany(initialUsers);
});

describe("POST /api/login", () => {
  test("user can log in successfully", async () => {
    const name = "name";
    const username = "username";
    const password = "password";

    const user = await api
      .post(USERS_API_URL)
      .send({ name, username, password })
      .expect(201);

    const response = await api
      .post(LOGIN_API_URL)
      .send({ username, password })
      .expect(200);

    const { body: loggedInUser } = response;
    const { token } = loggedInUser;

    assert.strictEqual(loggedInUser.name, name);
    assert.strictEqual(loggedInUser.username, username);
    assert.ok(token);

    const userToken = jwt.verify(token, process.env.SECRET);

    assert.strictEqual(userToken.username, username);
    assert.strictEqual(userToken.id, user.body.id);
  });

  test("invalid credentials return 401 with an error message", async () => {
    const response = await api
      .post(LOGIN_API_URL)
      .send({ username: "unknown", password: "unknown" })
      .expect(401);

    assert.match(response.body.error, /invalid/);
  });
});

describe("Users API", () => {
  test("username is required", async () => {
    const userDataWithoutUsername = {
      password: "password",
    };

    const response = await api
      .post(USERS_API_URL)
      .send(userDataWithoutUsername)
      .expect(400);

    assert.match(response.body.error, /username/);
    assert.match(response.body.error, /required/);
  });

  test("password is required", async () => {
    const userDataWithoutPassword = {
      username: "username",
    };

    const response = await api
      .post(USERS_API_URL)
      .send(userDataWithoutPassword)
      .expect(400);

    assert.match(response.body.error, /password/);
    assert.match(response.body.error, /required/);
  });

  test("username has a min length of 3 constraint", async () => {
    const validUsername = "username";
    const invalidUsername = "u";
    const password = "password";

    await api
      .post(USERS_API_URL)
      .send({ username: validUsername, password })
      .expect(201);

    const response = await api
      .post(USERS_API_URL)
      .send({ username: invalidUsername, password })
      .expect(400);

    assert.match(response.body.error, /username/);
    assert.match(response.body.error, /must be at least/);
  });

  test("password has a min length of 3 constraint", async () => {
    const username = "username";
    const validPassword = "password";
    const invalidPassword = "p";

    await api
      .post(USERS_API_URL)
      .send({ username, password: validPassword })
      .expect(201);

    const response = await api
      .post(USERS_API_URL)
      .send({ username, password: invalidPassword })
      .expect(400);

    assert.match(response.body.error, /password/);
    assert.match(response.body.error, /must be at least/);
  });

  test("username is unique", async () => {
    const theSameUser = {
      username: "username",
      password: "password",
    };

    await api.post(USERS_API_URL).send(theSameUser).expect(201);

    const response = await api
      .post(USERS_API_URL)
      .send(theSameUser)
      .expect(400);

    assert.match(response.body.error, /username/);
    assert.match(response.body.error, /unique/);
  });

  test("invalid user is not created", async () => {
    const before = await User.countDocuments();
    const invalidUserData = { username: "a", password: "b" };

    await api.post(USERS_API_URL).send(invalidUserData).expect(400);
    const after = await User.countDocuments();

    assert.strictEqual(before, after);
  });

  test("returns users with their blogs populated", async () => {
    await User.deleteMany({});

    const name = "name";
    const username = "username";
    const password = "password";

    const user = await api
      .post(USERS_API_URL)
      .send({ name, username, password })
      .expect(201);

    const title = "Title";
    const url = "https://blog.example.com";
    const author = "Blog Author";

    await api
      .post("/api/blogs")
      .send({ title, url, author, user: user.body.id })
      .expect(201);

    const response = await api.get(USERS_API_URL);
    const [userWithBlogData] = response.body;

    assert.strictEqual(userWithBlogData.blogs[0].title, title);
    assert.strictEqual(userWithBlogData.blogs[0].url, url);
    assert.strictEqual(userWithBlogData.blogs[0].author, author);
  });
});

after(async () => {
  await mongoose.connection.close();
});
