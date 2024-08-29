import axios from 'axios';

const BASE_URL = 'http://192.168.0.5:999/api/v1/Wishlist'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProductToWishlist = (productData) => {
    return apiClient.post('/', productData); // Отправляем данные продукта на сервер
  };