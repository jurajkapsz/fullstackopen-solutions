import axios from "axios";

const BASE_URL = "/api/login";

const login = async (credentials) => {
  return (await axios.post(BASE_URL, credentials)).data;
};

export default { login };
