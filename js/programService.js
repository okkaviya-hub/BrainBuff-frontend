const programService = {

  // GET /programs -> Page<TrainingProgram>
  getAll: async function (page = 0, size = 10) {
    const response = await api.get(`/programs?page=${page}&size=${size}`);
    return response.data;
  },

  // GET /programs/{id}
  getById: async function (id) {
    const response = await api.get(`/programs/${id}`);
    return response.data;
  },

  // POST /programs  (ROLE_NEURO_COACH only)
  create: async function (program) {
    const response = await api.post("/programs", program);
    return response.data;
  },

  // PUT /programs/{id}  (ROLE_NEURO_COACH only)
  update: async function (id, program) {
    const response = await api.put(`/programs/${id}`, program);
    return response.data;
  },

  // DELETE /programs/{id}  (ROLE_NEURO_COACH only)
  remove: async function (id) {
    const response = await api.delete(`/programs/${id}`);
    return response.data; // "Program deleted successfully."
  }
};
