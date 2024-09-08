import React, { useEffect, useState } from 'react';
import { CntUsers } from '../../../../Api/adminApi'; // Импорт метода для получения количества пользователей
import GroupAddIcon from '@mui/icons-material/GroupAdd'; // Импорт иконки
import './CntUsers.css'; // Подключаем стили

const CntUsersComponent = () => {
    const [userCount, setUserCount] = useState(0); // Состояние для количества пользователей

    useEffect(() => {
        // Получение количества пользователей
        const fetchUserCount = async () => {
            try {
                const response = await CntUsers();
                if (response.data && response.data.totalUsers) {
                    setUserCount(response.data.totalUsers); // Обновляем поле с количеством пользователей
                }
            } catch (error) {
                console.error('Ошибка при получении данных о количестве пользователей:', error);
            }
        };

        fetchUserCount();
    }, []);

    return (
        <div className="user-count-container">
            <h3>Total users</h3>
            <GroupAddIcon className="user-icon" /> {/* Добавление иконки */}
            <p className="user-count">{new Intl.NumberFormat('en-US').format(userCount)}</p>
        </div>
    );
};

export default CntUsersComponent;
