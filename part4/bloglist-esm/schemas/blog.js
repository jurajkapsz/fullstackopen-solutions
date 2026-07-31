import z from "zod";
import { userSchema, blogSchema, objectIdSchema } from "./common.js";
import { serializeObjectIds } from "../utils/normalize.js";

export const blogDbSchema = z.object({
  title: z.string(),
  author: z.string().optional(),
  url: z.url(),
  likes: z.number().default(0),
  user: objectIdSchema,
});

export const blogResponseSchema = blogSchema.extend({
  user: userSchema.nullable(),
});

export const blogUpdateSchema = z.object({
  title: z.string().optional(),
  author: z.string().optional(),
  url: z.url().optional(),
  likes: z.number().optional(),
});

export function normalizeBlogData(data) {
  return serializeObjectIds(blogResponseSchema.parse(data));
}
