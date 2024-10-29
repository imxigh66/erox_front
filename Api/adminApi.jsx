import axios from 'axios';

// Используем базовый URL для всех запросов
const apiClient = axios.create({
    baseURL: 'https://api.eroxshoes.com/api/v1/Admin',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true,
});

// Функция для получения данных по продажам с параметрами
export const TotalSales = () => {
    return apiClient.get('/TotalSales', {
        params: {
            getTodayCount: true,
            getThisWeekCount: true,
            getThisMonthCount: true,
            getTotalCount: true
        }
    });
};
export const Topselling = () => {
    return apiClient.get('/top-selling-products', {
        params: {
            topCount:10
        }
    });
};

export const RevenueByPeriod = (periodType) => {
    return apiClient.get('/revenue-by-period', {
        params: {
            periodType, // Параметр для типа периода (день, неделя, месяц, всё время)
        },
    });
};

export const CntUsers = () => {
    return apiClient.get('/countUser'
);
};


export const TopClients = () => {
    return apiClient.get('/top-clients', {
        params: {
            topCount:10
        }
    });
};