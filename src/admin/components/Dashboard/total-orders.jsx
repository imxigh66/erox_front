// src/admin/components/Dashboard/total-orders.jsx
import React, { useState } from 'react';
import { Card, CardContent, Typography, IconButton } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import './total-orders.css';

function TotalOrders() {
  const [activeButton, setActiveButton] = useState('month');

  return (
    <Card className="total-orders-card">
      <CardContent className="total-orders-content">
        <div className="total-orders-header">
          <div className="total-orders-icon">
            <ShoppingBagIcon fontSize="inherit" />
          </div>
          <div className="total-orders-amount">
            $108
            <ArrowDownwardIcon style={{ color: 'rgba(255, 255, 255, 0.5)', marginLeft: '8px' }} />
          </div>
        </div>
        <Typography className="total-orders-description">
          Total Order
        </Typography>
        <div className="total-orders-buttons">
          <button
            className={`total-orders-button ${activeButton === 'month' ? 'active' : ''}`}
            onClick={() => setActiveButton('month')}
          >
            Month
          </button>
          <button
            className={`total-orders-button ${activeButton === 'year' ? 'active' : ''}`}
            onClick={() => setActiveButton('year')}
          >
            Year
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export default TotalOrders;
