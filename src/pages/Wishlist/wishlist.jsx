import React, { useState } from 'react';
import { Container, Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import './wishlist.css'; // Измените на фактический путь к вашему CSS-файлу

const SavedItems = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Установите это значение на основе состояния пользователя

  return (
    <Container component="main" maxWidth="xs" className="saved-items-container">
      <Box textAlign="center" mt={5}>
        <FavoriteIcon className="saved-items-icon" />
        <Typography variant="h6" gutterBottom className="saved-items-text">
          You have no Saved Items
        </Typography>
        <Typography variant="body2" gutterBottom>
          Sign in to sync your Saved Items across all your devices.
        </Typography>
        <Button variant="contained" color="primary" component={RouterLink} to="/signin" className="saved-items-button">
          SIGN IN
        </Button>
      </Box>
    </Container>
  );
};

export default SavedItems;
