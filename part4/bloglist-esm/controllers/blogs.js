import express from "express";
import { blogsCollection, getObjectId } from "../utils/db.js";
import {
  normalizeBlogData,
  blogDbSchema,
  blogUpdateSchema,
} from "../schemas/blog.js";
import {
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
} from "../utils/errors.js";
import { blogWithUserPipeline } from "../utils/db_pipelines.js";

export const blogsRouter = express.Router();

blogsRouter.get("/", async (_request, response, next) => {
  const blogs = await blogsCollection
    .aggregate(blogWithUserPipeline())
    .toArray();

  try {
    const results = blogs.map(normalizeBlogData);
    response.json(results);
  } catch (error) {
    next(error);
  }
});

blogsRouter.post("/", async (request, response, next) => {
  try {
    const { user } = request;

    if (!user) throw new UnauthorizedError();

    const newBlog = blogDbSchema.parse({ ...request.body, user: user._id });
    const savedBlog = await blogsCollection.insertOne(newBlog);

    const blog = await blogsCollection
      .aggregate(blogWithUserPipeline({ _id: savedBlog.insertedId }))
      .next();

    const output = normalizeBlogData(blog);

    response.status(201).json(output);
  } catch (error) {
    next(error);
  }
});

blogsRouter.put("/:id", async (request, response, next) => {
  try {
    const blogPost = await blogsCollection.findOne({
      _id: getObjectId(request.params.id),
    });

    if (!blogPost) throw new NotFoundError();

    const valuesToUpdate = blogUpdateSchema.parse(request.body);

    if (Object.keys(valuesToUpdate).length === 0)
      return response.status(400).send();

    await blogsCollection.updateOne(
      { _id: blogPost._id },
      {
        $set: valuesToUpdate,
      },
    );

    const updatedBlog = await blogsCollection
      .aggregate(blogWithUserPipeline({ _id: blogPost._id }))
      .next();

    const output = normalizeBlogData(updatedBlog);

    response.json(output);
  } catch (error) {
    next(error);
  }
});

blogsRouter.delete("/:id", async (request, response, next) => {
  try {
    const { user } = request;

    if (!user) throw new UnauthorizedError();

    const blogToDelete = await blogsCollection.findOne({
      _id: getObjectId(request.params.id),
    });

    if (!blogToDelete) return response.status(204).send();

    if (!blogToDelete.user) throw new UnauthorizedError();

    if (user._id.toString() !== blogToDelete.user.toString())
      throw new ForbiddenError();

    await blogsCollection.deleteOne({ _id: blogToDelete._id });

    response.status(204).send();
  } catch (error) {
    next(error);
  }
});
