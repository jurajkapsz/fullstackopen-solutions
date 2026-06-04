import axios from "axios";

const BASE_URL = "http://localhost:3001/persons";

const getAll = () => axios.get(BASE_URL).then((response) => response.data);

const create = (newEntry) =>
  axios.post(BASE_URL, newEntry).then((response) => response.data);

const remove = (personId) =>
  axios.delete(`${BASE_URL}/${personId}`).then((response) => response.data);

const update = (personId, newData) =>
  axios
    .put(`${BASE_URL}/${personId}`, newData)
    .then((response) => response.data);

export default { getAll, create, remove, update };
