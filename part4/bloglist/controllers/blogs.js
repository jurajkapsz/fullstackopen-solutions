const blogsRouter = require("express").Router();
const Blog = require("../models/blog");
const User = require("../models/user");
const { NotFoundError, UnauthorizedError } = require("../utils/errors");
const jwt = require("jsonwebtoken");

blogsRouter.get("/", async (_request, response) => {
  const blogs = await Blog.find({}).populate("user", { name: 1, username: 1 });
  response.json(blogs);
});

blogsRouter.post("/", async (request, response, next) => {
  try {
    const { token } = request;

    if (!token) throw new UnauthorizedError();

    const userToken = jwt.verify(token, process.env.SECRET);
    const user = await User.findById(userToken.id);

    if (!user) throw new UnauthorizedError();

    const blog = new Blog({ ...request.body, user: user._id });
    const savedBlog = await blog.save();

    user.blogs = user.blogs.concat(savedBlog._id);
    await user.save();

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
    const { token } = request;

    if (!token) throw new UnauthorizedError();

    const userToken = jwt.verify(token, process.env.SECRET);
    const blogToDelete = await Blog.findById(request.params.id);

    if (!blogToDelete) return response.status(204).send();

    if (!blogToDelete.user) throw new UnauthorizedError();

    if (userToken.id !== blogToDelete.user.toString())
      throw new UnauthorizedError();

    await blogToDelete.deleteOne();

    response.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = blogsRouter;
