const dummy = (_blogs) => 1;

const totalLikes = (blogs) => blogs.reduce((acc, blog) => acc + blog.likes, 0);

const favoriteBlog = (blogs) =>
  blogs.reduce((acc, blog) => (blog.likes > acc.likes ? blog : acc), blogs[0]);

module.exports = { dummy, totalLikes, favoriteBlog };
