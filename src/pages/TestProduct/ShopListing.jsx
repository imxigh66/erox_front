import React, { useState, useEffect } from 'react';
import ProductFilter from './productFilter';
import ProductCard from './ProductCard';
import { getProductbyFilter } from '../../../Api/productApi';
import './ShopListing.css';

const ShoppingListing = () => {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 20;

    useEffect(() => {
        fetchFilteredProducts();
    }, [filters, currentPage]);

    const fetchFilteredProducts = async () => {
        try {
            // If filters are empty, fetch all products
            const queryParams = new URLSearchParams(filters).toString();
            const response = await getProductbyFilter(queryParams ? `?${queryParams}` : '');
            setProducts(response.data);
        } catch (error) {
            console.error("Ошибка при загрузке продуктов", error);
        }
    };

    const handleFilterChange = (filterType, value) => {
        setFilters({
            ...filters,
            [filterType]: value,
        });
        setCurrentPage(1); // Сброс на первую страницу при выборе фильтра
    };

    const loadMoreProducts = () => {
        setCurrentPage(currentPage + 1);
    };

    return (
        <div className="shopping-listing-container">
            <ProductFilter onFilterChange={handleFilterChange} />
            <div className="shopping-listing">
                {products.slice(0, currentPage * productsPerPage).map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
            {products.length > currentPage * productsPerPage && (
                <button className="load-more-button" onClick={loadMoreProducts}>Смотреть еще</button>
            )}
        </div>
    );
};

export default ShoppingListing;
