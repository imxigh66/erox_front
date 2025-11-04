import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/v1/Product'; 

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
export const addReview = (productId, reviewData) => {
    return apiClient.post(`/${productId}/reviews`, reviewData); 
  };
  
  export const getReview = () => {
      return apiClient.get(`/GetAllReviews`); 
  };

  export const deleteReview = ( productId, reviewId)=> {
    return apiClient.delete(`/${productId}/reviews/${reviewId}`); 
};