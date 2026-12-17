import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { usersCollection } from "../utils/db.js";
import { loginSchema } from "../schemas/auth.js";

export const loginRouter = express.Router();

loginRouter.post("/", async (request, response, next) => {
  try {
    const { username, password } = loginSchema.parse(request.body);

    const user = await usersCollection.findOne({ username });

    if (!user) {
      return response
        .status(401)
        .json({ error: "invalid username or password" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordCorrect) {
      return response
        .status(401)
        .json({ error: "invalid username or password" });
    }

    const userToken = {
      username: user.username,
      id: user._id,
    };

    const token = jwt.sign(userToken, process.env.SECRET);

    response
      .status(200)
      .send({ token, id: user._id, username: user.username, name: user.name });
  } catch (error) {
    next(error);
  }
});
