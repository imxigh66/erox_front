import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/Identity'; // Временно жестко закодируйте URL для тестирования

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Этот параметр позволяет сохранять куки
});


export const registerUser = (userData) => {
  return axios.post(`${BASE_URL}/registration`, userData);
};
  


export const loginUser = (userData) => {
  return apiClient.post(`/login`, userData);
};

export const getRoleByUser = (email) => {
  return apiClient.get(`/GetRoleByUser`, { params: { email } });
};

export const getCurrentUser = () => {
  return apiClient.get(`/currentuser`);
};

export const UpdateCurrentUser = (userData) => {
  return apiClient.patch(`/UpdateUserProfile`, userData);
};


export const сhangePassword = (data) => {
  return apiClient.post(`/ChangePassword`, data);
};

export const deleteAccount = () => {
  return apiClient.delete(`/DeleteAccount`);
};


export const Logout = () => {
  return apiClient.post(`/Logout`);
};