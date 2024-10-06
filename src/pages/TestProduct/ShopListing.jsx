import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import ProductFilter from './productFilter';
import ProductCard from './ProductCard';
import { getProductbyFilter } from '../../../Api/productApi';
import './ShopListing.css';

const ShoppingListing = () => {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [errorMessage, setErrorMessage] = useState(null);
    const productsPerPage = 20;
    const location = useLocation();
    
    const firstRender = useRef(true); // Добавляем флаг для первого рендера

    const updateFiltersFromURL = () => {
        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get('category');
        const sex = queryParams.get('sex'); // Извлекаем пол (sex) из URL

        const newFilters = {};
        if (category) {
            newFilters.category = category;
        }
        
        if (sex) {
            newFilters.sex = parseInt(sex, 10); // Преобразуем пол в число
        }

        setFilters(newFilters); // Устанавливаем фильтры
        setCurrentPage(1); // Сброс страницы после изменения фильтров
    };

    useEffect(() => {
        updateFiltersFromURL(); // Обновляем фильтры при изменении URL
    }, [location.search]);

    useEffect(() => {
        // Предотвращаем двойной запрос при первом рендере
        if (firstRender.current) {
            firstRender.current = false;
        } else {
            fetchFilteredProducts(); // Загружаем продукты при изменении фильтров или страницы
        }
    }, [filters, currentPage]);

    const fetchFilteredProducts = async () => {
        try {
            // Проверяем, есть ли какие-то фильтры
            const hasFilters = Object.keys(filters).length > 0;

            // Формируем параметры для запроса
            const queryParams = new URLSearchParams({
                page: currentPage,
                pageSize: productsPerPage,
                ...(hasFilters ? filters : {}) // Добавляем фильтры только если они есть
            }).toString();

            console.log("Запрос отправлен на сервер с фильтрами:", queryParams);

            const response = await getProductbyFilter(`?${queryParams}`);

            // Проверка наличия продуктов и правильного ответа
            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                setErrorMessage(null);
                setProducts(response.data); // В ответе уже должен быть массив продуктов
                setTotalPages(Math.ceil(response.totalItems / productsPerPage)); // Устанавливаем общее количество страниц
            } else {
                setErrorMessage("Таких продуктов нет.");
                setProducts([]); // Очищаем продукты, если ничего не найдено
            }
        } catch (error) {
            console.error("Ошибка при загрузке продуктов", error);
            setErrorMessage("Произошла ошибка при загрузке продуктов.");
        }
    };

    const handleFilterChange = (filterType, value) => {
        console.log("Фильтр изменён:", filterType, value); // Лог для проверки
        
        setFilters({
            ...filters,
            [filterType]: value,
        });
        setCurrentPage(1); // Сброс страницы после фильтра
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="shopping-listing-container">
            <ProductFilter onFilterChange={handleFilterChange} />
            {errorMessage ? (
                <div className="error-message">{errorMessage}</div>
            ) : (
                <div className="shopping-listing">
                    {products
                        .slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage)
                        .map((product, index) => (
                            <ProductCard key={index} product={product} />
                        ))}
                </div>
            )}
            {!errorMessage && totalPages > 1 && (
                <div className="pagination">
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index + 1}
                            className={`pagination-button ${currentPage === index + 1 ? 'active' : ''}`}
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ShoppingListing;
