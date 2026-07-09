const metricService = {

  // GET /analytics/metrics/{traineeId}
  getMetrics: async function (traineeId) {
    const response = await api.get(`/analytics/metrics/${traineeId}`);
    return response.data;
  }
};
