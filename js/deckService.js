const deckService = {

  // GET /decks  -> returns Page<MemoryDeck>
  getAll: async function (page = 0, size = 10) {
    const response = await api.get(`/decks?page=${page}&size=${size}`);
    return response.data;
  },

  // GET /decks/{id}
  getById: async function (id) {
    const response = await api.get(`/decks/${id}`);
    return response.data;
  },

  // POST /decks
  create: async function (deck) {
    const response = await api.post("/decks", deck);
    return response.data;
  },

  // PUT /decks/{id}
  update: async function (id, deck) {
    const response = await api.put(`/decks/${id}`, deck);
    return response.data;
  },

  // DELETE /decks/{id}
  remove: async function (id) {
    const response = await api.delete(`/decks/${id}`);
    return response.data; // "MemoryDeck deleted successfully."
  }
};
