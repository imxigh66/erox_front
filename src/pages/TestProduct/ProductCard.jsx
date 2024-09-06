import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import Button from '@mui/material/Button';

const ProductCard = ({ product }) => {
    console.log("Product Data:", product);
    if (!product) {
        console.error('ProductCard received undefined product:', product);
        return null;
    }

    // Форматирование цены
    const formatPrice = (price) => {
        return price > 0 ? `${price} L` : 'Цена не указана';
    };

    // Получаем название продукта на первом доступном языке
    const productName = product.names && product.names.length > 0 
        ? product.names[0].title 
        : 'Название не указано';

    // Первое и второе изображение
    const productImage = product.images && product.images.length > 0 
        ? `http://localhost:999${product.images[0]}` 
        : 'path/to/default-image.jpg';
        
    const productImageHover = product.images && product.images.length > 1 
        ? `http://localhost:999${product.images[1]}` 
        : productImage; // Если нет второго изображения, показываем первое

    return (
        <Link to={`/product/${product.productId}`} className="product-card-link">
            <div className="product-card">
                <div className="product-image-container" style={{ position: 'relative' }}>
                    <img 
                        src={productImage} 
                        alt={productName} 
                        className="product-image" 
                    />
                    <img 
                        src={productImageHover} 
                        alt={productName} 
                        className="product-image-hover" 
                    />
                </div>
                <div className="product-details">
                    <p className="product-name">{productName}</p>
                    <p className="product-price">{formatPrice(product.price)}</p>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
