import axios from 'axios';

const BASE_URL = 'http://localhost:5082/api/v1/Product'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProduct = (productData) => {
  return apiClient.post('/CreatePost', productData); // Отправляем данные продукта на сервер
};

