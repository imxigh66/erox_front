import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import Button from '@mui/material/Button';
const ProductCard = ({ product }) => {
    console.log("Product Data:", product);
    if (!product) {
        console.error('ProductCard received undefined product:', product);
        return null; // Возвращаем null или компонент-заглушку
    }

    // Форматирование цены
    const formatPrice = (price) => {
        return price > 0 ? `${price} L` : 'Цена не указана';
    };

    // Получаем название продукта на первом доступном языке
    const productName = product.names && product.names.length > 0 
        ? product.names[0].title 
        : 'Название не указано';
        const productImage = product.images && product.images.length > 0 
        ? `http://192.168.0.5:999${product.images[0]}` 
        : 'path/to/default-image.jpg';

    

    return (
        <Link to={`/product/${product.productId}`} className="product-card-link">
            <div className="product-card">
                <img 
                    src={productImage} 
                    alt={productName} 
                    className="product-image" 
                />
                <div className="product-details">
                    <p className="product-name">{productName}</p>
                    <p className="product-price">{formatPrice(product.price)}</p>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
