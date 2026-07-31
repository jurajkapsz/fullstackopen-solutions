import z from "zod";
import { ObjectId } from "mongodb";

export const objectIdSchema = z.instanceof(ObjectId);

export const userSchema = z.object({
  _id: objectIdSchema,
  name: z.string().nullable().optional(),
  username: z.string(),
});

export const blogSchema = z.object({
  _id: objectIdSchema,
  title: z.string(),
  author: z.string().optional(),
  url: z.url(),
  likes: z.number().default(0),
});
