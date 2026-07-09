const BASE_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Request interceptor -> attach JWT token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("bb_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor -> handle 401 globally (session expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // token invalid/expired -> force logout
      localStorage.removeItem("bb_token");
      localStorage.removeItem("bb_user");
      if (!window.location.pathname.includes("login.html")) {
        window.location.href = "login.html";
      }
    }
    return Promise.reject(error);
  }
);
