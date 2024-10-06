import React, { useEffect, useState } from 'react';
import { TopClients } from '../../../../Api/adminApi'; // Импорт методов
import { getUserById } from '../../../../Api/UserApi'; // Импорт API метода
import './TopClientsComponent.css'; // Подключаем стили
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Typography } from '@mui/material'; // Импорт компонента Typography

const TopClientsComponent = () => {
    const [clients, setClients] = useState([]); // Начальное значение пустой массив
    const [clientDetails, setClientDetails] = useState({}); // Хранение данных о клиентах

    useEffect(() => {
        // Получение данных о топ клиентах
        const fetchTopClients = async () => {
            try {
                const response = await TopClients();
                if (Array.isArray(response.data.payLoad)) {
                    setClients(response.data.payLoad); // Обновляем список клиентов, если это массив
                } else {
                    setClients([]); // Если данные не являются массивом, устанавливаем пустой массив
                    console.error('Ожидался массив, но получен другой тип данных:', response.data);
                }
            } catch (error) {
                console.error('Ошибка при получении данных о топ клиентах:', error);
            }
        };

        fetchTopClients();
    }, []);

    useEffect(() => {
        // Получение данных пользователя по его ID для каждого клиента
        const fetchClientDetails = async (userId) => {
            try {
                const response = await getUserById(userId);
                if (response.data) {
                    setClientDetails(prevState => ({
                        ...prevState,
                        [userId]: response.data.basicinfo // Сохраняем детали о каждом клиенте
                    }));
                }
            } catch (error) {
                console.error(`Ошибка при получении данных для пользователя ${userId}:`, error);
            }
        };

        clients.forEach(client => {
            if (!clientDetails[client.userId]) {
                fetchClientDetails(client.userId); // Запрос данных о клиенте, если они ещё не загружены
            }
        });
    }, [clients]);

    return (
        <div className="top-clients-container">
            <div className="client-name">
                <h3>Top clients</h3>
            </div>
            <ul className="client-list">
                {Array.isArray(clients) && clients.length > 0 ? (
                    clients.map((client, index) => {
                        const details = clientDetails[client.userId] || {}; // Данные о клиенте

                        return (
                            <li key={client.userId} className="client-item">
                                <div className="client-info">
                                    <AccountCircleIcon className="user-icon" />
                                    <div className="client-details">
                                        <span className="client-name">{details.firstname ? `${details.firstname} ${details.lastname}` : `User ${client.userId.slice(0, 4)}...`}</span>
                                        <span className="client-email">Email: {details.emailAddress || 'N/A'}</span>
                                        <span className="client-phone">Phone: {details.phone || 'N/A'}</span>
                                        <span className="client-city">City: {details.currentCity || 'N/A'}</span>
                                        <span className="client-orders">Total Orders: {client.totalOrders}</span>
                                    </div>
                                </div>
                                <div className="client-sum">
                                    <span className="total-sum">${new Intl.NumberFormat('en-US').format(client.totalSum)}</span>
                                    <span className="client-rank">#{index + 1}</span>
                                </div>
                            </li>
                        );
                    })
                ) : (
                    <Typography variant="body2">Нет данных о клиентах</Typography>
                )}
            </ul>
        </div>
    );
};

export default TopClientsComponent;
