import axios from 'axios';

const BASE_URL = 'hhttp://172.20.10.2:999/api/v1/UserProfile';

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