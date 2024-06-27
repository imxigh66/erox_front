// src/admin/components/Dashboard/popular-stock.jsx
import React from 'react';
import './popular-stock.css';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

function PopularStocks() {
  const stocks = [
    { name: 'Bajaj Finery', price: '$1839.00', change: '10% Profit', isUp: true },
    { name: 'TTML', price: '$100.00', change: '10% loss', isUp: false },
    { name: 'Reliance', price: '$200.00', change: '10% Profit', isUp: true },
    { name: 'TTML', price: '$189.00', change: '10% loss', isUp: false },
    { name: 'Stolon', price: '$189.00', change: '10% loss', isUp: false },
  ];

  return (
    <div className="popular-stocks">
      <div className="popular-stocks-header">Popular Stocks</div>
      {stocks.map((stock, index) => (
        <div key={index} className="stock-item">
          <div>
            <div className="stock-name">{stock.name}</div>
            <div className={stock.isUp ? 'stock-change up' : 'stock-change down'}>
              {stock.change}
            </div>
          </div>
          <div className="stock-price">
            {stock.price}
            <span className="stock-change-icon">
              {stock.isUp ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
            </span>
          </div>
        </div>
      ))}
      <div className="view-all">
        <a href="#">View All</a>
      </div>
    </div>
  );
}

export default PopularStocks;
