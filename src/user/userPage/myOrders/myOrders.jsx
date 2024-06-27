// src/pages/UserAccount/MyOrders.jsx

import React from 'react';
import { Box, Button, Container, Typography, Grid } from '@mui/material';
import './myOrders.css';

const MyOrders = () => {
  // Пример данных заказа
  const orders = [
    {
      id: 1,
      status: "IT'S DELIVERED!",
      deliveredDate: "Tuesday 16th April 2024",
      orderNo: "909286255",
      shippedDate: "09 Apr, 2024",
      items: [
        { id: 1, image: '/path/to/image1.jpg' },
        { id: 2, image: '/path/to/image2.jpg' },
        { id: 3, image: '/path/to/image3.jpg' },
      ]
    }
    // Добавьте другие заказы, если необходимо
  ];

  return (
    <Container component="main" maxWidth="lg" className="my-orders-container">
      <Typography variant="h4" gutterBottom>My Orders</Typography>
      <Button variant="outlined" className="help-button">Need Help?</Button>
      <Typography variant="body1" gutterBottom>Displaying {orders.length} orders</Typography>
      {orders.map((order) => (
        <Box key={order.id} className="order-card">
          <Typography variant="body1" className="order-status">ORDER STATUS: {order.status}</Typography>
          <Typography variant="body2">Delivered {order.deliveredDate}</Typography>
          <Box className="order-progress">
            <Box className="progress-bar" />
          </Box>
          <Grid container spacing={2}>
            {order.items.map((item) => (
              <Grid item key={item.id} xs={4} sm={3} md={2}>
                <img src={item.image} alt="Order item" className="order-item-image" />
              </Grid>
            ))}
          </Grid>
          <Typography variant="body2">ORDER NO.: {order.orderNo}</Typography>
          <Typography variant="body2">SHIPPED DATE: {order.shippedDate}</Typography>
          <Box className="order-actions">
            <Button variant="contained" className="track-button">Track Parcel</Button>
            <Button variant="contained" className="view-button">View Order</Button>
          </Box>
        </Box>
      ))}
    </Container>
  );
};

export default MyOrders;
