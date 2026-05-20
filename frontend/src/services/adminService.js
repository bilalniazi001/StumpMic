import api from './api';

const adminService = {
  // Matches
  createMatch: async (data) => {
    const response = await api.post('/admin/matches', data);
    return response.data;
  },
  updateMatch: async (id, data) => {
    const response = await api.put(`/admin/matches/${id}`, data);
    return response.data;
  },
  deleteMatch: async (id) => {
    const response = await api.delete(`/admin/matches/${id}`);
    return response.data;
  },
  updateLiveScorecard: async (id, data) => {
    const response = await api.put(`/admin/matches/${id}/live-scorecard`, data);
    return response.data;
  },
  updatePlayerScorecard: async (id, data) => {
    const response = await api.put(`/admin/matches/${id}/player-scorecard`, data);
    return response.data;
  },

  // Players
  createPlayer: async (data) => {
    const response = await api.post('/admin/players', data);
    return response.data;
  },
  updatePlayer: async (id, data) => {
    const response = await api.put(`/admin/players/${id}`, data);
    return response.data;
  },
  deletePlayer: async (id) => {
    const response = await api.delete(`/admin/players/${id}`);
    return response.data;
  },

  // News
  createNews: async (data) => {
    const response = await api.post('/admin/news', data);
    return response.data;
  },
  updateNews: async (id, data) => {
    const response = await api.put(`/admin/news/${id}`, data);
    return response.data;
  },
  deleteNews: async (id) => {
    const response = await api.delete(`/admin/news/${id}`);
    return response.data;
  },

  // Rankings
  createRanking: async (data) => {
    const response = await api.post('/admin/rankings', data);
    return response.data;
  },
  updateRanking: async (id, data) => {
    const response = await api.put(`/admin/rankings/${id}`, data);
    return response.data;
  },
  deleteRanking: async (id) => {
    const response = await api.delete(`/admin/rankings/${id}`);
    return response.data;
  },

  // Records
  createRecord: async (data) => {
    const response = await api.post('/admin/records', data);
    return response.data;
  },
  updateRecord: async (id, data) => {
    const response = await api.put(`/admin/records/${id}`, data);
    return response.data;
  },
  deleteRecord: async (id) => {
    const response = await api.delete(`/admin/records/${id}`);
    return response.data;
  },

  // Head to Head
  createHeadToHead: async (data) => {
    const response = await api.post('/admin/records/h2h', data);
    return response.data;
  },
  updateHeadToHead: async (id, data) => {
    const response = await api.put(`/admin/records/h2h/${id}`, data);
    return response.data;
  },
  deleteHeadToHead: async (id) => {
    const response = await api.delete(`/admin/records/h2h/${id}`);
    return response.data;
  }
};

export default adminService;
