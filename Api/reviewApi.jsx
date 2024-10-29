import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/Product'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
export const addReview = (productId, reviewData) => {
    return apiClient.post(`/${productId}/reviews`, reviewData); // Отправляем данные отзыва на сервер
  };
  
  export const getReview = () => {
      return apiClient.get(`/GetAllReviews`); // Получаем данные отзывов с сервера
  };

  export const deleteReview = ( productId, reviewId)=> {
    return apiClient.delete(`/${productId}/reviews/${reviewId}`); // Получаем данные отзывов с сервера
};