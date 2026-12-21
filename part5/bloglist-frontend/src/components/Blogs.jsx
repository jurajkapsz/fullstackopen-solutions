import Blog from "./Blog";

const Blogs = ({ blogs, handleLike, handleRemove, user }) => {
  return (
    <>
      <h1>Blogs</h1>

      {[...blogs]
        .sort((a, b) => b.likes - a.likes)
        .map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            handleLike={handleLike}
            handleRemove={handleRemove}
            isOwnerLoggedIn={user && user.id === blog.user.id}
          />
        ))}
    </>
  );
};

export default Blogs;
