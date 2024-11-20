import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import ProductFilter from './ProductFilter'; // Компонент фильтрации
import ProductCard from './ProductCard'; // Компонент карточки продукта
import { getProductbyFilter } from '../../../Api/productApi'; // Запрос к API
import './ShopListing.css'; // Стили

const ShoppingListing = () => {
    const [products, setProducts] = useState([]); // Продукты для отображения
    const [filters, setFilters] = useState({}); // Текущие фильтры
    const [currentPage, setCurrentPage] = useState(1); // Текущая страница
    const [totalPages, setTotalPages] = useState(1); // Общее количество страниц
    const [errorMessage, setErrorMessage] = useState(null); // Сообщение об ошибке
    const productsPerPage = 20; // Количество продуктов на странице
    const location = useLocation(); // Данные текущего URL

    const firstRender = useRef(true); // Флаг первого рендера

    // Обновление фильтров из URL
    const updateFiltersFromURL = () => {
        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get('category');
        const sex = queryParams.get('sex'); // Извлекаем пол

        const newFilters = {};
        if (category) {
            newFilters.category = category;
        }
        if (sex) {
            newFilters.sex = parseInt(sex, 10); // Преобразуем в число
        }

        setFilters(newFilters); // Устанавливаем фильтры
        setCurrentPage(1); // Сбрасываем на первую страницу
    };

    // Обновляем фильтры при изменении URL
    useEffect(() => {
        updateFiltersFromURL();
    }, [location.search]);

    // Загружаем продукты при изменении фильтров или страницы
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false; // Пропускаем первый рендер
        } else {
            fetchFilteredProducts();
        }
    }, [filters, currentPage]);

    // Запрос продуктов с фильтрацией
    const fetchFilteredProducts = async () => {
        try {
            const hasFilters = Object.keys(filters).length > 0;
            const queryParams = new URLSearchParams({
                page: currentPage,
                pageSize: productsPerPage,
                ...(hasFilters ? filters : {}) // Добавляем фильтры только если они есть
            }).toString();

            console.log("Запрос отправлен с фильтрами:", queryParams);
            const response = await getProductbyFilter(`?${queryParams}`);

            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                setErrorMessage(null);
                setProducts(response.data);
                setTotalPages(Math.ceil(response.totalItems / productsPerPage));
            } else {
                setErrorMessage("Таких продуктов нет.");
                setProducts([]);
            }
        } catch (error) {
            console.error("Ошибка при загрузке продуктов", error);
            setErrorMessage("Произошла ошибка при загрузке продуктов.");
        }
    };

    // Обработчик изменения фильтров
    const handleFilterChange = (filterType, value) => {
        setFilters({
            ...filters,
            [filterType]: value,
        });
        setCurrentPage(1); // Сброс страницы после изменения фильтров
    };

    // Обработчик изменения страницы
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Рендер компонентов
    return (
        <div className="shopping-listing-container">
            {/* Фильтр продуктов */}
            <ProductFilter onFilterChange={handleFilterChange} />

            {/* Ошибка или список продуктов */}
            {errorMessage ? (
                <div className="error-message">{errorMessage}</div>
            ) : (
                <div className="shopping-listing">
                    {products.map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))}
                </div>
            )}

            {/* Пагинация */}
            {!errorMessage && totalPages > 1 && (
                <div className="pagination">
                    {currentPage > 1 && (
                        <button
                            className="pagination-button"
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            &laquo; Назад
                        </button>
                    )}

                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index + 1}
                            className={`pagination-button ${
                                currentPage === index + 1 ? 'active' : ''
                            }`}
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}

                    {currentPage < totalPages && (
                        <button
                            className="pagination-button"
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Вперед &raquo;
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default ShoppingListing;
