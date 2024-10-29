import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/ProductSize';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});


export const GetSizes = (id) => {
    return apiClient.get(`/${id}`); // Отправляем данные продукта на сервер
  };
// Отправка размеров
export const PostSizes = (id, sizes) => {
  return apiClient.post(`/${id}/sizes`, sizes, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};