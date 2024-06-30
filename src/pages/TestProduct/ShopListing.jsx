import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './ShopListing.css';
import ProductFilter from './productFilter';
import initialProducts from './Data/productData/productData.jsx';
import ProductCard from './ProductCard';

const ShoppingListing = () => {
    const [products, setProducts] = useState([]);
    const [displayedProducts, setDisplayedProducts] = useState([]);
    const [filters, setFilters] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 20;
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const category = params.get('category');
        const filteredProducts = initialProducts.filter(product => product.category === category || !category);
        console.log('Filtered Products (Category):', filteredProducts); // Debugging
        setProducts(filteredProducts);
        setDisplayedProducts(filteredProducts.slice(0, productsPerPage));
        setCurrentPage(1);
    }, [location]);

    useEffect(() => {
        let filteredProducts = initialProducts;

        if (filters.size) {
            filteredProducts = filteredProducts.filter(product => product.size === filters.size);
        }

        if (filters.leather) {
            filteredProducts = filteredProducts.filter(product => product.material === filters.leather);
        }

        if (filters.colour) {
            filteredProducts = filteredProducts.filter(product => product.color === filters.colour);
        }

        if (filters.priceRange) {
            const [min, max] = filters.priceRange.split('-').map(Number);
            filteredProducts = filteredProducts.filter(product => {
                const price = parseFloat(product.price.replace('£', ''));
                return price >= min && price <= max;
            });
        }

        if (filters.sort) {
            if (filters.sort === 'low-to-high') {
                filteredProducts = filteredProducts.sort((a, b) => parseFloat(a.price.replace('£', '')) - parseFloat(b.price.replace('£', '')));
            } else if (filters.sort === 'high-to-low') {
                filteredProducts = filteredProducts.sort((a, b) => parseFloat(b.price.replace('£', '')) - parseFloat(a.price.replace('£', '')));
            } else if (filters.sort === 'newest') {
                filteredProducts = filteredProducts.sort((a, b) => b.id - a.id);
            }
        }

        console.log('Filtered Products (Filters):', filteredProducts); // Debugging
        setProducts(filteredProducts);
        setDisplayedProducts(filteredProducts.slice(0, currentPage * productsPerPage));
    }, [filters, currentPage]);

    const handleFilterChange = (filterType, value) => {
        setFilters({
            ...filters,
            [filterType]: value,
        });
        setCurrentPage(1);
    };

    const loadMoreProducts = () => {
        setCurrentPage(currentPage + 1);
    };

    console.log('Products:', products); // Debugging
    console.log('Displayed Products:', displayedProducts); // Debugging

    return (
        <div className="shopping-listing-container">
            <ProductFilter onFilterChange={handleFilterChange} />
            <div className="shopping-listing">
                {displayedProducts.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
            {displayedProducts.length < products.length && (
                <button className="load-more-button" onClick={loadMoreProducts}>Смотреть еще</button>
            )}
        </div>
    );
};

export default ShoppingListing;
