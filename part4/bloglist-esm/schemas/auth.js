import z from "zod";

export const loginSchema = z.object({
  username: z
    .string({ error: "username is required" })
    .min(3, "username must be at least 3 characters"),
  password: z
    .string({ error: "password is required" })
    .min(3, "password must be at least 3 characters"),
});
