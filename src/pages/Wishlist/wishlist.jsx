import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, List, ListItem, ListItemText, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';

import { GetProductsToWishlist, RemoveProductFromWishlist } from '../../../Api/wishlistApi'; // Импортируем функции API
import './wishlist.css'; // Измените на фактический путь к вашему CSS-файлу

const SavedItems = () => {
  const [wishlist, setWishlist] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await GetProductsToWishlist();
        setWishlist(response.data);
        setIsLoggedIn(true); // Пользователь аутентифицирован, если вишлист загружен успешно
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setIsLoggedIn(false); // Если запрос не удался, считаем, что пользователь не аутентифицирован
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemoveProduct = async (productId) => {
    try {
      await RemoveProductFromWishlist(productId);
      setWishlist(wishlist.filter(item => item.productId !== productId)); // Удаляем продукт из состояния
    } catch (error) {
      console.error('Error removing product from wishlist:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

   // Проверка на случай, если пользователь не залогинен
   if (!isLoggedIn) {
    return (
      <Container component="main" maxWidth="xs" className="saved-items-container">
        <Box textAlign="center" mt={5}>
          <FavoriteIcon className="saved-items-icon" />
          <Typography variant="h6" gutterBottom className="saved-items-text">
            Please sign in to view your wishlist
          </Typography>
          <Typography variant="body2" gutterBottom>
            Sign in to sync your wishlist across all your devices.
          </Typography>
          <Button variant="contained" color="primary" component={RouterLink} to="/signin" className="saved-items-button">
            SIGN IN
          </Button>
        </Box>
      </Container>
    );
  }

  // Проверка на случай, если пользователь залогинен, но вишлист пуст
  if (wishlist.length === 0) {
    return (
      <Container component="main" maxWidth="xs" className="saved-items-container">
        <Box textAlign="center" mt={5}>
          <FavoriteIcon className="saved-items-icon" />
          <Typography variant="h6" gutterBottom className="saved-items-text">
            Your wishlist is empty
          </Typography>
          <Typography variant="body2" gutterBottom>
            Browse our catalog and add items to your wishlist.
          </Typography>
         
        </Box>
      </Container>
    );
  }
  return (
    <Container component="main" maxWidth="sm" className="saved-items-container">
      <Box textAlign="center" mt={5}>
        <Typography variant="h4" gutterBottom className="saved-items-text">
          Your Saved Items
        </Typography>
        <List>
          {wishlist.map((item) => {
            const productName = item.names && item.names.length > 0 ? item.names[0].title : 'Название не указано';
            const imageUrl = item.images && item.images.length > 0 ? `http://172.20.10.2:999${item.images[0]}` : 'path/to/default-image.jpg';
            const finalPrice = item.discountPrice || item.price;

            return (
              <ListItem key={item.productId} secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveProduct(item.productId)}>
                  <DeleteIcon />
                </IconButton>
              } alignItems="flex-start">
                <img 
                  src={imageUrl} 
                  alt={productName} 
                  style={{ width: '60px', height: '60px', objectFit: 'cover', marginRight: '16px', borderRadius: '8px' }} 
                />
                <ListItemText
                  primary={productName}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="textPrimary">
                        Price: {finalPrice} ₽
                      </Typography>
                      {item.discountPrice && item.discountPrice !== item.price && (
                        <Typography component="span" variant="body2" color="textSecondary" style={{ textDecoration: 'line-through', marginLeft: '8px' }}>
                          Original: {item.price} ₽
                        </Typography>
                      )}
                    </>
                  }
                />
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Container>
  );
};

export default SavedItems;
