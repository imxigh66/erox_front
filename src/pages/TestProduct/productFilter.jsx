import React, { useState } from 'react';
import './productFilter.css'; // Подключаем обновленный файл CSS

const ProductFilter = ({ onFilterChange }) => {
    const [dropdown, setDropdown] = useState(null);

    const toggleDropdown = (name) => {
        setDropdown(dropdown === name ? null : name);
    };

    const handleFilterChange = (filterType, value) => {
        onFilterChange(filterType, value);
        setDropdown(null);
    };

    return (
        <div className="product-filter-container">
            <div className="product-filter">
                {/* Фильтр по категориям */}
                <div className="filter-group">
                    <button 
                        className={`filter-button ${dropdown === 'category' ? 'active' : ''}`} 
                        onClick={() => toggleDropdown('category')}
                    >
                        Категория
                    </button>
                    {dropdown === 'category' && (
                        <div className="dropdown-content">
                            <a href="#" onClick={() => handleFilterChange('category', 'sneakers')}>Кроссовки</a>
                            <a href="#" onClick={() => handleFilterChange('category', 'Slides & Sandals')}>Сандалии и шлепанцы</a>
                            <a href="#" onClick={() => handleFilterChange('category', 'Ballerinas')}>Балетки</a>
                            <a href="#" onClick={() => handleFilterChange('category', 'Loafers & Flat shoes')}>Лоферы и плоская обувь</a>
                            <a href="#" onClick={() => handleFilterChange('category', 'Pumps')}>Туфли</a>
                            <a href="#" onClick={() => handleFilterChange('category', 'Boots')}>Ботинки</a>
                        </div>
                    )}
                </div>

                {/* Фильтр по сезону */}
                <div className="filter-group">
                    <button 
                        className={`filter-button ${dropdown === 'season' ? 'active' : ''}`} 
                        onClick={() => toggleDropdown('season')}
                    >
                        Сезон
                    </button>
                    {dropdown === 'season' && (
                        <div className="dropdown-content">
                            {['Лето', 'Зима', 'Весна', 'Осень'].map(season => (
                                <a href="#" key={season} onClick={() => handleFilterChange('season', season)}>{season}</a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Фильтр по цене */}
                <div className="filter-group">
                    <button 
                        className={`filter-button ${dropdown === 'price' ? 'active' : ''}`} 
                        onClick={() => toggleDropdown('price')}
                    >
                        Цена
                    </button>
                    {dropdown === 'price' && (
                        <div className="dropdown-content">
                            <a href="#" onClick={() => handleFilterChange('price', '0-50')}>₽0 - ₽50</a>
                            <a href="#" onClick={() => handleFilterChange('price', '51-100')}>₽51 - ₽100</a>
                            <a href="#" onClick={() => handleFilterChange('price', '101-150')}>₽101 - ₽150</a>
                            <a href="#" onClick={() => handleFilterChange('price', '151-200')}>₽151 - ₽200</a>
                        </div>
                    )}
                </div>

                {/* Прочие фильтры, такие как размер и цвет */}
                <div className="filter-group">
                    <button 
                        className={`filter-button ${dropdown === 'size' ? 'active' : ''}`} 
                        onClick={() => toggleDropdown('size')}
                    >
                        Размер
                    </button>
                    {dropdown === 'size' && (
                        <div className="dropdown-content">
                            {['36', '37', '38', '39', '40', '41'].map(size => (
                                <a href="#" key={size} onClick={() => handleFilterChange('size', size)}>{size}</a>
                            ))}
                        </div>
                    )}
                </div>

                <div className="filter-group">
                    <button 
                        className={`filter-button ${dropdown === 'colour' ? 'active' : ''}`} 
                        onClick={() => toggleDropdown('colour')}
                    >
                        Цвет
                    </button>
                    {dropdown === 'colour' && (
                        <div className="dropdown-content">
                            {['Красный', 'Синий', 'Зеленый'].map(color => (
                                <a href="#" key={color} onClick={() => handleFilterChange('colour', color)}>{color}</a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductFilter;
