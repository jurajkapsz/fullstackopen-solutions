import axios from "axios";

const BASE_URL = "/api/blogs";

const getAll = async () => {
  return (await axios.get(BASE_URL)).data;
};

export default { getAll };
