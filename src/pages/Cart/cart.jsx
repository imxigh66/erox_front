import React, { useState, useEffect } from 'react';
import Drawer from '@mui/material/Drawer';
import { Container, Box, Typography, Button, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete'; // Импортируем иконку удаления
import { GetProductsToCard, DeleteProductToCard } from '../../../Api/cartApi'; // Импортируем метод DeleteProductToCard
import './cart.css';

const Cart = ({ isOpen, onClose }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await GetProductsToCard(); // Используем метод getCart для получения данных корзины
        setCartItems(response.data);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Ошибка при получении элементов корзины:', error);
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen) {
      fetchCartItems();
    }
  }, [isOpen]);

  const handleDelete = async (id) => {
    try {
      await DeleteProductToCard(id); // Удаляем продукт из корзины
      setCartItems(prevItems => prevItems.filter(item => item.productId !== id)); // Обновляем состояние, убирая удалённый элемент
    } catch (error) {
      console.error('Ошибка при удалении продукта:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 400, // Уменьшенная ширина панели
          backgroundColor: 'rgba(255, 255, 255, 0.0)', // Прозрачность панели
          boxShadow: 'none',
        },
      }}
    >
      <Container component="main" maxWidth="sm" className="cart-container">
        <Box textAlign="center" mt={5}>
          <Typography variant="h4" gutterBottom className="cart-text">
            Ваша корзина
          </Typography>
          {!isLoggedIn && (
            <Box mb={3}>
              <Typography variant="body1" gutterBottom className="cart-text">
                Чтобы видеть свои товары, войдите в аккаунт.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                component={RouterLink}
                to="/signin"
                onClick={onClose}
                sx={{ mb: 2 }}
              >
                Войти
              </Button>
             
            </Box>
          )}
          {cartItems.length === 0 && isLoggedIn && (
            <Typography variant="h6" gutterBottom className="cart-text">
              Ваша корзина пуста
            </Typography>
          )}
          <List>
            {cartItems.map((item, index) => {
              const sizeText = item.sizes && item.sizes.length > 0 ? item.sizes[0].size : 'N/A';
              const sizeId = item.sizes && item.sizes.length > 0 ? item.sizes[0].sizeId : null;

              return (
                <ListItem key={index} data-sizeid={sizeId}>
                  <ListItemText
                    primary={`Продукт: ${item.productId}`}
                    secondary={`Количество: ${item.quantity}, Цвет: ${item.color}, Размер: ${sizeText}`}
                  />
                  <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(item.productId)}>
                    <DeleteIcon />
                  </IconButton>
                </ListItem>
              );
            })}
          </List>
          {isLoggedIn && cartItems.length > 0 && (
            <Box mt={3}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                component={RouterLink}
                to="/checkout"
                onClick={onClose}
              >
                Оформить заказ
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                fullWidth
                sx={{ mt: 1 }}
                onClick={onClose}
              >
                Продолжить шоппинг
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </Drawer>
  );
};

export default Cart;
