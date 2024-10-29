import axios from 'axios';

const BASE_URL = 'https://api.eroxshoes.com/api/v1/Wishlist'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProductToWishlist = (productData) => {
    return apiClient.post('/', productData); // Отправляем данные продукта на сервер
  };

  export const GetProductsToWishlist = () => {
    return apiClient.get('/'); // Отправляем данные продукта на сервер
  };

  export const RemoveProductFromWishlist = (id) => {
    return apiClient.delete(`/${id}`); // Удаляем продукт из вишлиста по его ID
  };