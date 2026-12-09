import axios from "axios";
const API = axios.create({
  baseURL: "https://blood-connect-mo4h.vercel.app",
});

export default API;