import axios from 'axios';

const BASE_URL = 'hhttp://172.20.10.2:999/api/v1/Order';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});


export const addOrder = (Data) => {
    return apiClient.post('/', Data); // Отправляем данные продукта на сервер
  };

  export const GetAllOrders = () => {
    return apiClient.get('/GetAllOrders'); // Отправляем данные продукта на сервер
  };


  export const GetCurrentOrder = () => {
    return apiClient.get('/'); // Отправляем данные продукта на сервер
  };


  export const UpdateOrder = (id, updateData) => {
    return apiClient.patch(`/${id}`, updateData, {
      headers: {
        'Content-Type': 'application/json', // Убедитесь, что это действительно нужно
        // Добавьте токен авторизации, если это необходимо
      },
    });
  };
  