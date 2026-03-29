import api from './api';

export const getLiveMatches = async () => {
  const response = await api.get('/matches/live');
  return response.data.data;
};

export const getMatchDetails = async (id) => {
  const response = await api.get(`/matches/${id}`);
  return response.data.data;
};
