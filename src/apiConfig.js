const API_BASE_URL =
  import.meta.env.MODE === "production" ? "/api" : "http://localhost:5001";

export default API_BASE_URL;
