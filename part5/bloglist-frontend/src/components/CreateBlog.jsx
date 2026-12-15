import { useState } from "react";

const CreateBlog = ({ onSubmit }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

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
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Create New Blog</legend>
        <p>
          <label>
            Title:
            <br />
            <input
              type="text"
              name="title"
              value={title}
              onChange={({ target }) => setTitle(target.value)}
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
            />
          </label>
        </p>
        <p>
          <button disabled={isLoading}>Create</button>
        </p>
      </fieldset>
    </form>
  );
};

export default CreateBlog;
