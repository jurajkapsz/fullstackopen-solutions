const { describe, test, beforeEach, after } = require("node:test");
const assert = require("node:assert");
const mongoose = require("mongoose");
const Blog = require("../models/blog");
const User = require("../models/user");
const { api, createLoggedInUser, BLOGS_API_URL } = require("./test_helper");

const initialBlogs = [
  {
    title: "React patterns",
    author: "Michael Chan",
    url: "https://reactpatterns.com/",
    likes: 7,
  },
  {
    title: "Go To Statement Considered Harmful",
    author: "Edsger W. Dijkstra",
    url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
    likes: 5,
  },
  {
    title: "Canonical string reduction",
    author: "Edsger W. Dijkstra",
    url: "http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html",
    likes: 12,
  },
  {
    title: "First class tests",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.html",
    likes: 10,
  },
  {
    title: "TDD harms architecture",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html",
    likes: 0,
  },
  {
    title: "Type wars",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
    likes: 2,
  },
];

beforeEach(async () => {
  await Blog.deleteMany({});
  await Blog.insertMany(initialBlogs);
  await User.deleteMany({});
});

describe("GET /api/blogs", () => {
  test("returns all blogs as JSON", async () => {
    const response = await api
      .get(BLOGS_API_URL)
      .expect(200)
      .expect("Content-Type", /application\/json/);

    assert.strictEqual(response.body.length, initialBlogs.length);
  });

  test("all blog posts have id property", async () => {
    const response = await api.get(BLOGS_API_URL);

    assert.ok(response.body.every(blogPostHasId));

    function blogPostHasId(blogPost) {
      return Object.hasOwn(blogPost, "id");
    }
  });

  test("returns blogs with creator details", async () => {
    await Blog.deleteMany({});

    const user = await createLoggedInUser();

    await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send({
        title: "Title",
        url: "https://blog.example.com",
        author: "Blog Author",
        likes: 0,
      })
      .expect(201);

    const response = await api.get(BLOGS_API_URL);
    const [blogWithUserData] = response.body;

    assert.strictEqual(blogWithUserData.user.name, user.name);
    assert.strictEqual(blogWithUserData.user.username, user.username);
  });
});

describe("POST /api/blogs", () => {
  test("new blog post is saved correctly", async () => {
    const user = await createLoggedInUser();

    const newBlogPost = {
      title: "New Title",
      author: "New Author",
      url: "https://blog.example.test/",
      likes: 111,
    };

    const savedBlogPostResponse = await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPost)
      .expect(201)
      .expect("Content-Type", /application\/json/);

    // eslint-disable-next-line no-unused-vars
    const { id, ...savedBlogPost } = savedBlogPostResponse.body;

    assert.deepStrictEqual(savedBlogPost, {
      ...newBlogPost,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
      },
    });
  });

  test("rejects blog creation without a token", async () => {
    const newBlogPost = {
      title: "New Title",
      author: "New Author",
      url: "https://blog.example.test/",
      likes: 111,
    };

    await api.post(BLOGS_API_URL).send(newBlogPost).expect(401);
  });

  test("likes defaults to 0 if missing", async () => {
    const user = await createLoggedInUser();

    const newBlogPostWithoutLikesProperty = {
      title: "Blog Title",
      author: "Blog Author",
      url: "https://blog.example.test/",
    };

    const savedBlogPost = await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPostWithoutLikesProperty);

    assert.strictEqual(savedBlogPost.body.likes, 0);
  });

  test("returns 400 if title is missing", async () => {
    const user = await createLoggedInUser();

    const newBlogPostWithoutTitle = {
      author: "Blog Author",
      url: "https://blog.example.test/",
      likes: 10,
    };

    await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPostWithoutTitle)
      .expect(400);
  });

  test("returns 400 if url is missing", async () => {
    const user = await createLoggedInUser();

    const newBlogPostWithoutUrl = {
      title: "Blog Title",
      author: "Blog Author",
      likes: 10,
    };

    await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPostWithoutUrl)
      .expect(400);
  });
});

describe("DELETE /api/blogs/:id", () => {
  test("deletes the logged-in user's blog", async () => {
    const user = await createLoggedInUser();

    const newBlogPost = {
      title: "New Title",
      author: "New Author",
      url: "https://blog.example.test/",
      likes: 111,
    };

    const savedBlogPost = await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPost)
      .expect(201);

    const allBlogPosts = await api.get(BLOGS_API_URL).expect(200);

    await api
      .delete(`${BLOGS_API_URL}/${savedBlogPost.body.id}`)
      .set("Authorization", `Bearer ${user.token}`)
      .expect(204);

    const allBlogPostsAfterDelete = await api.get(BLOGS_API_URL);

    assert.ok(
      !allBlogPostsAfterDelete.body.some(
        ({ id }) => id === savedBlogPost.body.id,
      ),
    );
    assert.strictEqual(
      allBlogPosts.body.length - 1,
      allBlogPostsAfterDelete.body.length,
    );
  });

  test("rejects deletion by an unauthorized user", async () => {
    const user = await createLoggedInUser();
    const otherUser = await createLoggedInUser("other");

    const newBlogPost = {
      title: "New Title",
      author: "New Author",
      url: "https://blog.example.test/",
      likes: 111,
    };

    const savedBlogPost = await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPost)
      .expect(201);

    await api
      .delete(`${BLOGS_API_URL}/${savedBlogPost.body.id}`)
      .set("Authorization", `Bearer ${otherUser.token}`)
      .expect(403);
  });

  test("rejects deletion without a token", async () => {
    const user = await createLoggedInUser();

    const newBlogPost = {
      title: "New Title",
      author: "New Author",
      url: "https://blog.example.test/",
      likes: 111,
    };

    const savedBlogPost = await api
      .post(BLOGS_API_URL)
      .set("Authorization", `Bearer ${user.token}`)
      .send(newBlogPost)
      .expect(201);

    await api.delete(`${BLOGS_API_URL}/${savedBlogPost.body.id}`).expect(401);
  });
});

describe("PUT /api/blogs/:id", () => {
  test("requires authenticated user", async () => {
    const blogPosts = await api.get(BLOGS_API_URL).expect(200);
    const [blogPostToUpdate] = blogPosts.body;

    await api
      .put(`${BLOGS_API_URL}/${blogPostToUpdate.id}`)
      .send({ likes: 0 })
      .expect(401);
  });

  test("updates an existing blog post", async () => {
    const user = await createLoggedInUser();
    const newLikes = 1234;

    const blogPosts = await api.get(BLOGS_API_URL).expect(200);
    const [blogPostToUpdate] = blogPosts.body;

    const updatedBlogPost = await api
      .put(`${BLOGS_API_URL}/${blogPostToUpdate.id}`)
      .set("Authorization", `Bearer ${user.token}`)
      .send({ likes: newLikes })
      .expect(200)
      .expect("Content-Type", /application\/json/);

    assert.deepStrictEqual(updatedBlogPost.body, {
      ...blogPostToUpdate,
      likes: newLikes,
    });
  });

  test("returns 404 when blog post does not exist", async () => {
    const user = await createLoggedInUser();
    const nonExistingBlogId = new mongoose.Types.ObjectId().toString();

    await api
      .put(`${BLOGS_API_URL}/${nonExistingBlogId}`)
      .set("Authorization", `Bearer ${user.token}`)
      .send()
      .expect(404);
  });
});

after(async () => {
  await mongoose.connection.close();
});
