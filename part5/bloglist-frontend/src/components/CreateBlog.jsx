import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateBlog = ({ onSubmit, isUserLoggedIn }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

  if (!isUserLoggedIn) {
    navigate("/login");
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isLoading) return;

    setIsLoading(true);

    try {
      const isSuccessful = await onSubmit({ title, author, url });

      if (isSuccessful) {
        setTitle("");
        setAuthor("");
        setUrl("");
        navigate("/");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Create New Blog</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Title:
            <br />
            <input
              type="text"
              name="title"
              value={title}
              onChange={({ target }) => setTitle(target.value)}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Author:
            <br />
            <input
              type="text"
              name="author"
              value={author}
              onChange={({ target }) => setAuthor(target.value)}
              required
            />
          </label>
        </p>
        <p>
          <label>
            URL:
            <br />
            <input
              type="text"
              name="url"
              value={url}
              onChange={({ target }) => setUrl(target.value)}
              required
            />
          </label>
        </p>
        <p>
          <button disabled={isLoading}>Create</button>
        </p>
      </form>
    </>
  );
};

export default CreateBlog;
