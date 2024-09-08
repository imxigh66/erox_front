import React, { useState, useEffect } from 'react';
import {  addReview } from '../../../../Api/reviewApi'; // Импорт API функций

import ReviewForm from './ReviewForm'; // Импорт компонента формы добавления отзыва

const Reviews = ({ productId }) => {
    const [reviews, setReviews] = useState([]);

   
    // Функция отправки отзыва на сервер
    const handleAddReview = async (review) => {
        try {
            // Используем addReview функцию из reviewApi
            const response = await addReview(review.productId, review);

            // Логируем ответ сервера
            console.log("Ответ сервера:", response);

            // Проверка на успешный ответ
            if (response.status !== 200) {
                throw new Error(`Ошибка: ${response.statusText}`);
            }

            // Лог успешного добавления отзыва
            console.log("Отзыв успешно добавлен", response.data);
            
            // Обновление состояния (например, добавление нового отзыва в список)
            setReviews([...reviews, response.data]);  
        } catch (error) {
            console.error('Ошибка при добавлении отзыва:', error.message);
            alert('Ошибка при добавлении отзыва: ' + error.message);
        }
    };

    return (
        <>
           
            <ReviewForm productId={productId} onSubmit={handleAddReview} /> {/* Передаем productId в ReviewForm */}
        </>
    );
};

export default Reviews;
