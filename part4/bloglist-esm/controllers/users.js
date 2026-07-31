import express from "express";
import bcrypt from "bcrypt";
import { usersCollection } from "../utils/db.js";
import {
  normalizeUserData,
  userDbSchema,
  userRegistrationSchema,
} from "../schemas/user.js";
import { userWithBlogPipeline } from "../utils/db_pipelines.js";

export const usersRouter = express.Router();

usersRouter.get("/", async (_request, response, next) => {
  const users = await usersCollection
    .aggregate(userWithBlogPipeline())
    .toArray();

  try {
    const output = users.map(normalizeUserData);
    response.json(output);
  } catch (error) {
    next(error);
  }
});

usersRouter.post("/", async (request, response, next) => {
  try {
    const { name, username, password } = userRegistrationSchema.parse(
      request.body,
    );

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = userDbSchema.parse({
      name,
      username,
      passwordHash,
    });

    const result = await usersCollection.insertOne(user);

    const createdUser = await usersCollection
      .aggregate(userWithBlogPipeline({ _id: result.insertedId }))
      .next();

    const output = normalizeUserData(createdUser);
    response.status(201).json(output);
  } catch (error) {
    next(error);
  }
});
