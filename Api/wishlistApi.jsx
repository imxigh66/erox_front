import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/v1/Wishlist'; 

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProductToWishlist = (productData) => {
    return apiClient.post('/', productData); 
  };

  export const GetProductsToWishlist = () => {
    return apiClient.get('/'); 
  };

  export const RemoveProductFromWishlist = (id) => {
    return apiClient.delete(`/${id}`); 
  };