import axios from 'axios';


const BASE_URL = 'http://localhost:5000/api/v1/Product'; 

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProduct = (productData) => {
  return apiClient.post('/CreateProduct', productData); 
};

export const getProduct = () => {
    return apiClient.get('/GetAllProducts'); 
  };

  export const updateProduct = (id, updatedData) => {
    return apiClient.patch(`/${id}`, updatedData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  };
  
  export const deleteProduct = (id) => {
    return apiClient.delete(`/${id}`, {
      headers: {
        'Content-Type': 'application/json', 
        
      },
    });
  };
  export const getProductbyFilter = (queryParams) => {
    return apiClient.get(`/GetProductsByFilters${queryParams}`);
};

export const UploadProductImages = (productId, formData) => {
  return apiClient.post(`/UploadProductImages/${productId}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
