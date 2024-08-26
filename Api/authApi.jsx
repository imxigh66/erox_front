import axios from 'axios';

const BASE_URL = 'https://localhost:7063/api/v1/Identity'; // Временно жестко закодируйте URL для тестирования

export const registerUser = (userData) => {
  return axios.post(`${BASE_URL}/registration`, userData);
};