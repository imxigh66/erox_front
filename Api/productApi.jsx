import axios from 'axios';


const BASE_URL = 'https://api.eroxshoes.com/api/v1/Product'; // URL для API

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const addProduct = (productData) => {
  return apiClient.post('/CreateProduct', productData); // Отправляем данные продукта на сервер
};

export const getProduct = () => {
    return apiClient.get('/GetAllProducts'); // Предполагается, что этот путь возвращает все продуктыpm run dev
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
        'Content-Type': 'application/json', // Убедитесь, что это действительно нужно
        // Добавьте токен авторизации, если это необходимо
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
