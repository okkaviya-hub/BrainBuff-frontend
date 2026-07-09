const sessionService = {

  // POST /sessions/submit  (ROLE_TRAINEE)
  submit: async function (resultPayload) {
    const response = await api.post("/sessions/submit", resultPayload);
    return response.data; // "Result submitted successfully."
  },

  // GET /sessions/history  (ROLE_TRAINEE) -> Page<ActivitySession>
  getHistory: async function (page = 0, size = 10) {
    const response = await api.get(`/sessions/history?page=${page}&size=${size}`);
    return response.data;
  }
};
