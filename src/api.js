import axios from "axios";

const API = axios.create({
    //Test
  baseURL: "http://localhost:5056/api",
});

export default API;