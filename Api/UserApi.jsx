import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/UserProfile';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const getUsers = () => {
  return apiClient.get(`/`);
};

export const getUserById = (id) => {
  return apiClient.get(`/${id}`);
};