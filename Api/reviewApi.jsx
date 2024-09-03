import axios from 'axios';

const BASE_URL = 'http://172.20.10.2:999/api/v1/Product'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
export const addReview = (productId, reviewData) => {
    return apiClient.post(`/${productId}/reviews`, reviewData); // Отправляем данные отзыва на сервер
  };
  
  export const getReview = (productId) => {
      return apiClient.get(`/${productId}/reviews`); // Получаем данные отзывов с сервера
  };