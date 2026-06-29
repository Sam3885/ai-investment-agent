import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-investment-agent-backend-jxl0.onrender.com",
});

export default api;