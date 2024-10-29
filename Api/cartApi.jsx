// cartApi.jsx
import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/Card';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const GetProductsToCard = () => {
  return apiClient.get('/');
};


export const addProductToCard = (productData) => {
    return apiClient.post('/', productData); // Отправляем данные продукта на сервер
  };

  export const DeleteProductToCard = (id) => {
    return apiClient.delete(`/${id}`); // Отправляем данные продукта на сервер
  };
