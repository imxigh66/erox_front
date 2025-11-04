import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Импортируем хук useTranslation
import './ProductCard.css';
import Button from '@mui/material/Button';

const ProductCard = ({ product }) => {
    const { i18n } = useTranslation(); // Получаем объект i18n для текущего языка

    if (!product) {
        console.error('ProductCard received undefined product:', product);
        return null;
    }

    // Сопоставление кодов языков i18n с кодами языков в базе данных
    const languageMapping = {
        en: 2,
        it: 3,
        ru: 1,
        ro: 0,
    };

    // Форматирование цены
    const formatPrice = (price) => {
        return price > 0 ? `${price} MDL` : 'Цена не указана';
    };

    // Получаем название продукта на текущем языке
    const currentLanguageCode = languageMapping[i18n.language];
    const productName = product.names && product.names.length > 0 
        ? product.names.find(name => name.languageCode === currentLanguageCode)?.title || 'Название не указано'
        : 'Название не указано';

    // Первое и второе изображение
    const productImage = product.images && product.images.length > 0 
        ? product.images[0] 
        : 'path/to/default-image.jpg';
        
    const productImageHover = product.images && product.images.length > 1 
        ? product.images[1]
        : productImage; // Если нет второго изображения, показываем первое

    const hasDiscount = product.discountPrice && product.discountPrice > 0;
    const displayedPrice = hasDiscount ? product.discountPrice : product.price;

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
                    <p
                        className="product-price"
                        style={{ color: hasDiscount ? 'red' : 'inherit' }}
                    >
                        {formatPrice(displayedPrice)}
                    </p>
                    
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
