const authService = {

  // POST /auth/login  (baseURL already has /api, so path is just /auth/login)
  login: async function (credentials) {
    const response = await api.post("/auth/login", credentials);
    const data = response.data;

    // Backend may return flat {token, username, role, userId}
    // or nested {token, user: {username, role}}
    const token = data.token;
    let user;
    if (data.user) {
      user = data.user;
    } else {
      user = {
        username: data.username,
        role: data.role,
        userId: data.userId
      };
    }

    localStorage.setItem("bb_token", token);
    localStorage.setItem("bb_user", JSON.stringify(user));

    return data;
  },

  // POST /auth/register
  register: async function (payload) {
    const response = await api.post("/auth/register", payload);
    return response.data;
  },

  logout: function () {
    localStorage.removeItem("bb_token");
    localStorage.removeItem("bb_user");
    window.location.href = "login.html";
  },

  getCurrentUser: function () {
    const raw = localStorage.getItem("bb_user");
    return raw ? JSON.parse(raw) : null;
  },

  getToken: function () {
    return localStorage.getItem("bb_token");
  },

  isAuthenticated: function () {
    return !!localStorage.getItem("bb_token");
  },

  // Redirect to login if not authenticated - call at top of every protected page
  requireAuth: function () {
    if (!this.isAuthenticated()) {
      window.location.href = "login.html";
    }
  }
};
