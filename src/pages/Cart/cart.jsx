import React, { useState } from 'react';
import { Container, Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import './cart.css'; // Измените на фактический путь к вашему CSS-файлу

const Cart = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Установите это значение на основе состояния пользователя

  return (
    <Container component="main" maxWidth="xs" className="cart-container">
      <Box textAlign="center" mt={5}>
        <ShoppingCartIcon className="cart-icon" />
        <Typography variant="h6" gutterBottom className="cart-text">
        Your bag is empty
        </Typography>
        <Typography variant="body2" gutterBottom>
        Items remain in your bag for 60 minutes, and then they’re moved to your Saved Items.

Sign in to see your bag
and get shopping!
        </Typography>
        <Button variant="contained" color="primary" component={RouterLink} to="/signin" className="cart-button">
          SIGN IN
        </Button>
      </Box>
    </Container>
  );
};

export default Cart;
