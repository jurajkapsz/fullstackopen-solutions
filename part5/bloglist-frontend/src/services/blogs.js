import axios from "axios";

const BASE_URL = "/api/blogs";

const getAll = async () => {
  return (await axios.get(BASE_URL)).data;
};

const create = async (payload, userToken) => {
  const config = {};
  if (userToken) {
    config.headers = { Authorization: `Bearer ${userToken}` };
  }

  return (await axios.post(BASE_URL, payload, config)).data;
};

const like = async (blog, userToken) => {
  const config = {};

  if (userToken) {
    config.headers = { Authorization: `Bearer ${userToken}` };
  }

  const { id, title, author, url } = blog;

  return (
    await axios.put(
      `${BASE_URL}/${id}`,
      { id, title, author, url, likes: blog.likes + 1 },
      config,
    )
  ).data;
};

const remove = async (blog, userToken) => {
  if (!userToken) throw new Error("Not logged in");

  const config = {
    headers: { Authorization: `Bearer ${userToken}` },
  };

  return (await axios.delete(`${BASE_URL}/${blog.id}`, config)).data;
};

export default { getAll, create, like, remove };
