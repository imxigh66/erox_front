import axios from 'axios';

const BASE_URL = 'http://192.168.0.5:999/api/v1/Wishlist'; // URL для API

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