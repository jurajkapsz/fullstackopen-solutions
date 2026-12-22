const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const {
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
} = require("../utils/errors");

blogsRouter.get("/", async (_request, response) => {
  const blogs = await Blog.find({}).populate("user", { name: 1, username: 1 });
  response.json(blogs);
});

blogsRouter.post("/", async (request, response, next) => {
  try {
    const { user } = request;

    if (!user) throw new UnauthorizedError();

    const blog = new Blog({ ...request.body, user: user._id });
    const savedBlog = await blog.save();
    await savedBlog.populate("user", { name: 1, username: 1 });

    user.blogs = user.blogs.concat(savedBlog._id);
    await user.save();

    response.status(201).json(savedBlog);
  } catch (error) {
    next(error);
  }
});

blogsRouter.put("/:id", async (request, response, next) => {
  try {
    const { user } = request;

    if (!user) throw new UnauthorizedError();

    const blogPost = await Blog.findById(request.params.id);

    if (!blogPost) throw new NotFoundError();

    for (const [key, value] of Object.entries(request.body)) {
      const isKeyValid = Boolean(blogPost.schema.path(key));

      if (key === "id" || !isKeyValid || blogPost[key] === value) continue;

      blogPost[key] = value;
    }

    const updatedBlogPost = await blogPost.save();
    await updatedBlogPost.populate("user", { name: 1, username: 1 });

    response.json(updatedBlogPost);
  } catch (error) {
    next(error);
  }
});

blogsRouter.delete("/:id", async (request, response, next) => {
  try {
    const { user } = request;

    if (!user) throw new UnauthorizedError();

    const blogToDelete = await Blog.findById(request.params.id);

    if (!blogToDelete) return response.status(204).send();

    if (!blogToDelete.user) throw new UnauthorizedError();

    if (user._id.toString() !== blogToDelete.user.toString())
      throw new ForbiddenError();

    await blogToDelete.deleteOne();

    response.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = blogsRouter;
