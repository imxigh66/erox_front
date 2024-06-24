import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import './ShopListing.css';
import ProductFilter from './productFilter'; // Убедитесь, что путь корректен
import initialProducts from './Data/productData/productData.jsx'; // Импорт общего массива продуктов

const ShoppingListing = () => {
    const [products, setProducts] = useState([]);
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const category = params.get('category');

        const filteredProducts = initialProducts.filter(product => product.category === category || !category);
        setProducts(filteredProducts);
    }, [location]);

    return (
        <div className="shopping-listing-container">
            <ProductFilter />
            <div className="shopping-listing">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-details">
                <p className="product-name">{product.name}</p>
                <p className="product-price">{product.price}</p>
                <div className="product-actions">
                    <button className="more-colors">MORE COLOURS</button>
                    <Link to={`/product/${product.id}`} className="detail-link">
                        <button className="more-colors">Detail</button>
                    </Link>
                </div>
                <button className="love-button">❤</button>
            </div>
        </div>
    );
};

export default ShoppingListing;
