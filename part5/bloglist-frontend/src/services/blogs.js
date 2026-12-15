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

export default { getAll, create };
