import axios from 'axios';

const BASE_URL = 'http://192.168.0.5:999/api/v1/Order';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});


export const addOrder = (Data) => {
    return apiClient.post('/', Data); // Отправляем данные продукта на сервер
  };

