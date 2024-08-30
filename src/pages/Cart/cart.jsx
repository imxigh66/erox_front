import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete'; // Импортируем иконку удаления
import { GetProductsToCard, DeleteProductToCard } from '../../../Api/cartApi'; // Импортируем метод DeleteProductToCard
import './cart.css';

const Cart = () => {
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

    fetchCartItems(); // Загружаем корзину при монтировании компонента
  }, []);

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

  if (!isLoggedIn || cartItems.length === 0) {
    return (
      <Container component="main" maxWidth="xs" className="cart-container">
        <Box textAlign="center" mt={5}>
          <ShoppingCartIcon className="cart-icon" />
          <Typography variant="h6" gutterBottom className="cart-text">
            Your bag is empty
          </Typography>
          <Typography variant="body2" gutterBottom>
            Items remain in your bag for 60 minutes, and then they’re moved to your Saved Items.
            Sign in to see your bag and get shopping!
          </Typography>
          <Button variant="contained" color="primary" component={RouterLink} to="/signin" className="cart-button">
            SIGN IN
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="sm" className="cart-container">
        <Box textAlign="center" mt={5}>
            <Typography variant="h4" gutterBottom className="cart-text">
                Ваша корзина
            </Typography>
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
            <Box mt={3}>
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    component={RouterLink} 
                    to={{
                      pathname: "/checkout",
                      state: { cartItems }
                    }} 
                >
                    Оформить заказ
                </Button>
            </Box>
        </Box>
    </Container>
  );
}

export default Cart;
