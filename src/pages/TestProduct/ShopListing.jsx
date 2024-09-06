import React, { useState, useEffect } from 'react';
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
    const productsPerPage = 20; // Количество продуктов на одной странице

    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const category = queryParams.get('category');

        if (category) {
            handleFilterChange('category', category);
        } else {
            fetchFilteredProducts(); // Загружаем все продукты, если категория не указана
        }
    }, [location.search]);

    useEffect(() => {
        fetchFilteredProducts();
    }, [filters, currentPage]);

    const fetchFilteredProducts = async () => {
        try {
            const queryParams = new URLSearchParams(filters).toString();
            const response = await getProductbyFilter(queryParams ? `?${queryParams}` : '');

            if (response.data.length === 0) {
                setErrorMessage("Таких продуктов нет.");
            } else {
                setErrorMessage(null); // Сбрасываем ошибку, если есть продукты
                setProducts(response.data);
                setTotalPages(Math.ceil(response.data.length / productsPerPage)); // Рассчитываем общее количество страниц
            }
        } catch (error) {
            console.error("Ошибка при загрузке продуктов", error);
            setErrorMessage("Произошла ошибка при загрузке продуктов.");
        }
    };

    const handleFilterChange = (filterType, value) => {
        setFilters({
            ...filters,
            [filterType]: value,
        });
        setCurrentPage(1); // Сброс на первую страницу при выборе фильтра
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
