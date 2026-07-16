const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const { NotFoundError } = require("../utils/errors");

blogsRouter.get("/", async (_request, response) => {
  const blogs = await Blog.find({});
  response.json(blogs);
});

blogsRouter.post("/", async (request, response, next) => {
  try {
    const blog = new Blog(request.body);
    const savedBlog = await blog.save();
    response.status(201).json(savedBlog);
  } catch (error) {
    next(error);
  }
});

blogsRouter.put("/:id", async (request, response, next) => {
  try {
    const blogPost = await Blog.findById(request.params.id);

    if (!blogPost) throw new NotFoundError();

    let hasUpdate = false;

    for (const [key, value] of Object.entries(request.body)) {
      const isKeyValid = Boolean(blogPost.schema.path(key));

      if (key === "id" || !isKeyValid || blogPost[key] === value) continue;

      blogPost[key] = value;
      hasUpdate = true;
    }

    if (!hasUpdate) return response.status(204).send();

    const updatedBlogPost = await blogPost.save();
    response.json(updatedBlogPost);
  } catch (error) {
    next(error);
  }
});

blogsRouter.delete("/:id", async (request, response, next) => {
  try {
    await Blog.findByIdAndDelete(request.params.id);
    response.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = blogsRouter;
