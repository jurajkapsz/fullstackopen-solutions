export function dummy(_blogs) {
  return 1;
}

export function totalLikes(blogs) {
  return blogs.reduce((acc, blog) => acc + blog.likes, 0);
}

export function favoriteBlog(blogs) {
  return blogs.reduce(
    (acc, blog) => (blog.likes > acc.likes ? blog : acc),
    blogs[0],
  );
}

export function mostBlogs(blogs) {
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
}

export function mostLikes(blogs) {
  const authors = blogs.map(({ author, likes }) => ({ author, likes }));

  return (
    authors.reduce(
      (acc, author) => (author.likes > acc.likes ? author : acc),
      authors[0],
    ) || null
  );
}
