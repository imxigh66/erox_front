import axios from 'axios';

const BASE_URL = 'http://51.222.86.61/api/v1/UserProfile';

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