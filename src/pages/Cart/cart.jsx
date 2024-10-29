import React, { useState, useEffect } from 'react';
import Drawer from '@mui/material/Drawer';
import { Container, Box, Typography, Button, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from 'react-i18next'; // Импортируем хук для перевода
import { GetProductsToCard, DeleteProductToCard } from '../../../Api/cartApi';
import './cart.css';

const Cart = ({ isOpen, onClose }) => {
  const { t, i18n } = useTranslation(); // Используем хук для переводов и текущего языка
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Маппинг языков для выбора правильного названия
  const languageMapping = {
    en: 2,
    it: 3,
    ru: 1,
    ro: 0,
  };

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await GetProductsToCard();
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
      await DeleteProductToCard(id);
      setCartItems(prevItems => prevItems.filter(item => item.productId !== id));
    } catch (error) {
      console.error('Ошибка при удалении продукта:', error);
    }
  };

  if (loading) {
    return <div>{t('loading')}</div>;
  }

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      PaperProps={{
        sx: {
          backgroundColor: '#010101',
          width: '400px',
          minHeight: '100vh',
          color: '#fff',
        },
      }}
    >
      <Container component="main" maxWidth="sm" className="cart-container" sx={{ backgroundColor: '#010101', color: '#fff' }}>
        <Box textAlign="center" mt={5} sx={{ backgroundColor: '#010101', color: '#fff' }}>
          <Typography variant="h4" gutterBottom className="cart-text">
            {t('cartTitle')}
          </Typography>
          {!isLoggedIn && (
            <Box mb={3}>
              <Typography variant="body1" gutterBottom className="cart-text">
                {t('loginPrompt')}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                component={RouterLink}
                to="/signin"
                onClick={onClose}
                sx={{ mb: 2, color: '#fff' }}
              >
                {t('loginButtonCart')}
              </Button>
            </Box>
          )}
          {cartItems.length === 0 && isLoggedIn && (
            <Typography variant="h6" gutterBottom className="cart-text">
              {t('cartEmpty')}
            </Typography>
          )}
          <List>
            {cartItems.map((item, index) => {
              // Получаем язык и находим название продукта в нужном языке
              const currentLanguageCode = languageMapping[i18n.language];
              const productName = item.names && item.names.find(name => name.languageCode === currentLanguageCode)?.title || t('productNotFound');
              const sizeText = item.sizes && item.sizes.length > 0 ? item.sizes[0].size : 'N/A';
              const sizeId = item.sizes && item.sizes.length > 0 ? item.sizes[0].sizeId : null;

              const finalPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
              const hasDiscount = item.discountPrice > 0;

              return (
                <ListItem key={index} data-sizeid={sizeId} alignItems="flex-start" sx={{ color: '#fff' }}>
                  <RouterLink to={`/product/${item.productId}`} onClick={onClose}>
                    <img
                      src={`https://api.eroxshoes.com/${item.images[0]}`}
                      alt={productName}
                      style={{ width: '60px', height: '60px', objectFit: 'cover', marginRight: '16px', borderRadius: '8px' }}
                    />
                  </RouterLink>

                  <ListItemText
                    primary={`${t('product')}: ${productName}`}
                    secondary={
                      <>
                        <Typography component="span" variant="body2" color="textPrimary" sx={{ color: '#fff' }}>
                          {`${t('quantity')}: ${item.quantity}`}
                        </Typography>
                        <br />
                        <Typography component="span" variant="body2" color="textPrimary" sx={{ color: '#fff' }}>
                          {`${t('size')}: ${sizeText}`}
                        </Typography>
                        <br />
                        <Typography component="span" variant="body2" color="textPrimary" sx={{ color: '#fff' }}>
                          {`${t('price')}: ${finalPrice} MDL`}
                        </Typography>
                        {hasDiscount && (
                          <Typography component="span" variant="body2" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                            {`${t('originalPriceCart')}: ${item.price} MDL`}
                          </Typography>
                        )}
                        <br />
                        <Typography component="span" variant="body2" color="textPrimary" sx={{ color: '#fff' }}>
                          {`${t('itemCode')}: ${item.code}`}
                        </Typography>
                      </>
                    }
                  />
                  <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(item.productId)} sx={{ color: '#fff' }}>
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
                {t('checkoutButton')}
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                fullWidth
                sx={{ mt: 1, color: '#fff', borderColor: '#fff' }}
                onClick={onClose}
              >
                {t('continueShopping')}
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </Drawer>
  );
};

export default Cart;
