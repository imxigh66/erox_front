import React, { useEffect, useState } from 'react';
import { Topselling } from '../../../../Api/adminApi'; // Импортируем функцию API
import './TopSellingProducts.css'; // Подключаем стили

const TopSellingProducts = () => {
    const [topProducts, setTopProducts] = useState([]);

    // Получаем данные о топ-продуктах при монтировании компонента
    useEffect(() => {
        const fetchTopProducts = async () => {
            try {
                const response = await Topselling();
                setTopProducts(response.data); // Предполагаем, что данные возвращаются в response.data
            } catch (error) {
                console.error('Error fetching top-selling products:', error);
            }
        };

        fetchTopProducts();
    }, []);

    return (
        <div className="top-selling-products">
            <h2>Top selling products</h2>
            <ul className="product-list">
                {topProducts.map((product, index) => (
                    <li key={product.code} className="product-item">
                        <div className="product-image">
                            {/* Проверяем, есть ли изображение. Если нет, используем заглушку */}
                            <img 
                                src={product.images ? `https://api.eroxshoes.com/${product.images}` : 'https://via.placeholder.com/50'} 
                                alt={product.productName} 
                            />
                        </div>
                        <div className="product-details">
                            <h3>{product.productName}</h3>
                            <p>Total Sold: {product.totalQuantitySold}</p>
                            <p>Code: {product.code}</p>
                        </div>
                        <div className="product-price">
                            <p>{`#${index + 1}`}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TopSellingProducts;
