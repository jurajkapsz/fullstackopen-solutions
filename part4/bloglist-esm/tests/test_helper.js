import supertest from "supertest";
import { app } from "../app.js";

export const api = supertest(app);

export const BLOGS_API_URL = "/api/blogs";
export const USERS_API_URL = "/api/users";
export const LOGIN_API_URL = "/api/login";

export async function createLoggedInUser(username = "username") {
  const name = "name";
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
}
