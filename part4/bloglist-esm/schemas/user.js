import z from "zod";
import { userSchema, blogSchema } from "./common.js";
import { loginSchema } from "./auth.js";
import { serializeObjectIds } from "../utils/normalize.js";

export const userRegistrationSchema = loginSchema.extend({
  name: z.string().optional(),
});

export const userDbSchema = z.object({
  name: z.string().optional(),
  username: z.string(),
  passwordHash: z.string(),
});

export const userResponseSchema = userSchema.extend({
  blogs: z.array(blogSchema),
});

export function normalizeUserData(data) {
  return serializeObjectIds(userResponseSchema.parse(data));
}
