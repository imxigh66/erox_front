import React, { useState } from 'react';
import './productFilter.css'; // Ensure the file name matches exactly

const ProductFilter = () => {
    const [dropdown, setDropdown] = useState(null);

    const toggleDropdown = (name) => {
        setDropdown(dropdown === name ? null : name);
    };

    return (
        <div className="product-filter-container">
            <div className="product-filter">
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('sort')}>Sort</button>
                    {dropdown === 'sort' && (
                        <div className="dropdown-content">
                            <a href="#">Price: Low to High</a>
                            <a href="#">Price: High to Low</a>
                            <a href="#">Newest Arrivals</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('size')}>Size</button>
                    {dropdown === 'size' && (
                        <div className="dropdown-content">
                            <a href="#">36</a>
                            <a href="#">37</a>
                            <a href="#">38</a>
                            <a href="#">39</a>
                            <a href="#">40</a>
                            <a href="#">41</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('discount')}>Discount %</button>
                    {dropdown === 'discount' && (
                        <div className="dropdown-content">
                            <a href="#">10%</a>
                            <a href="#">20%</a>
                            <a href="#">30%</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('trainerStyle')}>Trainer Style</button>
                    {dropdown === 'trainerStyle' && (
                        <div className="dropdown-content">
                            <a href="#">Casual</a>
                            <a href="#">Sports</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('leather')}>Leather</button>
                    {dropdown === 'leather' && (
                        <div className="dropdown-content">
                            <a href="#">Leather</a>
                            <a href="#">Suede</a>
                            <a href="#">Nabuk</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('colour')}>Colour</button>
                    {dropdown === 'colour' && (
                        <div className="dropdown-content">
                            <a href="#">Red</a>
                            <a href="#">Blue</a>
                            <a href="#">Green</a>
                        </div>
                    )}
                </div>
                <div className="filter-group">
                    <button className="filter-button" onClick={() => toggleDropdown('priceRange')}>Price Range</button>
                    {dropdown === 'priceRange' && (
                        <div className="dropdown-content">
                            <a href="#">£0 - £50</a>
                            <a href="#">£51 - £100</a>
                            <a href="#">£101 - £150</a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductFilter;
