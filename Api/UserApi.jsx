import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};

export const getUserById = (id) => {
  return axios.get(`${BASE_URL}/users/${id}`);
};

export const createUser = (userData) => {
  return axios.post(`${BASE_URL}/users`, userData);
};

export const updateUser = (id, userData) => {
  return axios.put(`${BASE_URL}/users/${id}`, userData);
};

export const deleteUser = (id) => {
  return axios.delete(`${BASE_URL}/users/${id}`);
};