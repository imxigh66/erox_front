import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Grid, Card, CardMedia, CardContent, CardActions, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { GetProductsToWishlist, RemoveProductFromWishlist } from '../../../Api/wishlistApi';
import './wishlist.css';

const SavedItems = () => {
  const { t, i18n } = useTranslation(); // Используем хук для переводов
  const [wishlist, setWishlist] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Маппинг языковых кодов
  const languageMapping = {
    en: 2,
    it: 3,
    ru: 1,
    ro: 0,
  };

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const response = await GetProductsToWishlist();
        setWishlist(response.data);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemoveProduct = async (productId) => {
    try {
      console.log('Removing product with ID:', productId);
      const response = await RemoveProductFromWishlist(productId);
      console.log('Response from server:', response);
      setWishlist(wishlist.filter(item => item.productId !== productId));
    } catch (error) {
      if (error.response) {
        console.error('Error response:', error.response.data);
      } else if (error.request) {
        console.error('No response received:', error.request);
      } else {
        console.error('Error during request setup:', error.message);
      }
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isLoggedIn) {
    return (
      <Container component="main" maxWidth="lg" className="saved-items-container">
        <Box textAlign="center" mt={5}>
          <FavoriteIcon className="saved-items-icon" style={{ fontSize: '144px' }} />
          <Typography variant="h4" gutterBottom className="saved-items-text">
            {t('signInTitle')}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {t('signInDescription')}
          </Typography>
        </Box>
      </Container>
    );
  }

  if (wishlist.length === 0) {
    return (
      <Container component="main" maxWidth="lg" className="saved-items-container">
        <Box textAlign="center" mt={5}>
          <FavoriteIcon className="saved-items-icon" style={{ fontSize: '144px' }} />
          <Typography variant="h4" gutterBottom className="saved-items-text">
            {t('wishlistEmptyTitle')}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {t('wishlistEmptyDescription')}
          </Typography>
        </Box>
      </Container>
    );
  }

  const currentLanguageCode = languageMapping[i18n.language]; // Получаем текущий язык

  return (
    <Container component="main" maxWidth="lg" className="saved-items-container" style={{ padding: '100px' }}>
      <Box textAlign="center" mt={5}>
        <Typography variant="h3" gutterBottom className="saved-items-text" style={{ fontSize: '2.5rem' }}>
          {t('savedItemsTitle')}
        </Typography>
        <Grid container spacing={4}>
          {wishlist.map((item) => {
            // Находим название продукта на текущем языке
            const productName = item.names?.find(name => name.languageCode === currentLanguageCode)?.title || t('productNotFound');
            const imageUrl = item.images && item.images.length > 0 ? `https://api.eroxshoes.com/${item.images[0]}` : 'path/to/default-image.jpg';
            const finalPrice = item.discountPrice || item.price;

            return (
              <Grid item xs={12} sm={6} md={4} key={`${item.productId}_${Math.random()}`}>
                <Card>
                  <Box position="relative">
                    <RouterLink to={`/product/${item.productId}`}>
                      <CardMedia
                        component="img"
                        alt={productName}
                        height="300"
                        image={imageUrl}
                        title={productName}
                      />
                    </RouterLink>
                    <IconButton
                      style={{ position: 'absolute', top: 8, right: 8, color: 'black' }}
                      onClick={() => handleRemoveProduct(item.productId)}
                    >
                      <DeleteIcon style={{ fontSize: '30px', color: 'black' }} />
                    </IconButton>
                  </Box>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      {productName}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Typography variant="h6">
                      {finalPrice} L
                    </Typography>
                    {item.discountPrice && (
                      <Typography variant="body2" color="textSecondary" style={{ textDecoration: 'line-through', marginLeft: '8px' }}>
                        {t('originalPrice')}: {item.price} L
                      </Typography>
                    )}
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Container>
  );
};

export default SavedItems;
