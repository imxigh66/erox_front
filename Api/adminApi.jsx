import axios from 'axios';


const apiClient = axios.create({
    baseURL: 'http://localhost:5000/api/v1/Admin',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true,
});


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
            periodType, 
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