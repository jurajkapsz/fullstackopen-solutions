import express from "express";
import { loginRouter } from "./controllers/login.js";
import { blogsRouter } from "./controllers/blogs.js";
import { usersRouter } from "./controllers/users.js";
import {
  tokenExtractor,
  userExtractor,
  errorHandler,
  unknownEndpoint,
} from "./utils/middleware.js";

export const app = express();

app.use(express.json());
app.use(tokenExtractor);
app.use("/api/login", loginRouter);
app.use("/api/blogs", userExtractor, blogsRouter);
app.use("/api/users", usersRouter);
app.use(unknownEndpoint);
app.use(errorHandler);
