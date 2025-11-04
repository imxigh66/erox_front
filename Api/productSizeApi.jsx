import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/v1/ProductSize';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});


export const GetSizes = (id) => {
    return apiClient.get(`/${id}`); 
  };

export const PostSizes = (id, sizes) => {
  return apiClient.post(`/${id}/sizes`, sizes, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};