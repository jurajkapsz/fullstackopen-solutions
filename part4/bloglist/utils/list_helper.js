const dummy = (_blogs) => 1;

const totalLikes = (blogs) => blogs.reduce((acc, blog) => acc + blog.likes, 0);

const favoriteBlog = (blogs) =>
  blogs.reduce((acc, blog) => (blog.likes > acc.likes ? blog : acc), blogs[0]);

const mostBlogs = (blogs) => {
  const counts = new Map();

  let result = null;
  let max = 0;

  for (const blog of blogs) {
    const count = (counts.get(blog.author) ?? 0) + 1;
    counts.set(blog.author, count);

    if (count > max) {
      max = count;
      result = { author: blog.author, blogs: count };
    }
  }

  return result;
};

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs };
