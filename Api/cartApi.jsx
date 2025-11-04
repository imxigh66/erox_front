// cartApi.jsx
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/v1/Card';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const GetProductsToCard = () => {
  return apiClient.get('/');
};


export const addProductToCard = (productData) => {
    return apiClient.post('/', productData); 
  };

  export const DeleteProductToCard = (id) => {
    return apiClient.delete(`/${id}`); 
  };
