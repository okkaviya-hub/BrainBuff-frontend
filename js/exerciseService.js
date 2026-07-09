const exerciseService = {

  // GET /exercises -> Page<CognitiveExercise>
  getAll: async function (page = 0, size = 10) {
    const response = await api.get(`/exercises?page=${page}&size=${size}`);
    return response.data;
  },

  // GET /exercises/{id}
  getById: async function (id) {
    const response = await api.get(`/exercises/${id}`);
    return response.data;
  },

  // POST /exercises  (ROLE_SYSTEM_ARCHITECT only)
  create: async function (exercise) {
    const response = await api.post("/exercises", exercise);
    return response.data;
  },

  // PUT /exercises/{id}  (ROLE_SYSTEM_ARCHITECT only)
  update: async function (id, exercise) {
    const response = await api.put(`/exercises/${id}`, exercise);
    return response.data;
  },

  // DELETE /exercises/{id}
  remove: async function (id) {
    const response = await api.delete(`/exercises/${id}`);
    return response.data;
  }
};
