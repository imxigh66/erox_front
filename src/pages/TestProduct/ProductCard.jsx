import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    console.log("Product Data:", product);
    if (!product) {
        console.error('ProductCard received undefined product:', product);
        return null; // Возвращаем null или компонент-заглушку
    }

    // Форматирование цены
    const formatPrice = (price) => {
        return price > 0 ? `${price} ₽` : 'Цена не указана';
    };

    return (
        <div className="product-card">
            <img 
                src={product.image || 'path/to/default-image.jpg'} 
                alt={product.name || 'Product Image'} 
                className="product-image" 
            />
            <div className="product-details">
                <p className="product-name">{product.name || 'Название не указано'}</p>
                <p className="product-price">{formatPrice(product.price)}</p>
                <div className="product-actions">
                <Link to={`/product/${product.productId}`} className="detail-link">
                        <button className="more-colors">Подробнее</button>
                    </Link>
                </div>
                <button className="love-button">❤</button>
            </div>
        </div>
    );
};

export default ProductCard;
