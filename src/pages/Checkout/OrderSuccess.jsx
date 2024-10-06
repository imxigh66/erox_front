import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // Подключаем переводы
import lockIcon from '../../assets/free-icon-bag-7578466.png'
// Импортируем иконку (если она находится в папке public/images/)

const OrderSuccess = () => {
  const { t } = useTranslation(); // Хук для использования переводов

  return (
    <Container style={{ textAlign: 'center', marginTop: '150px' }}>
      <Box style={{ marginBottom: '250px' }}>
        <img src={lockIcon} alt="Order Success Icon" style={{ width: '150px', height: '150px' }} />
        <Typography variant="h4" gutterBottom>
          {t('orderSuccess.title')}
        </Typography>
        <Typography variant="h6" gutterBottom>
          {t('orderSuccess.thankYou')}
        </Typography>
        <Typography variant="body1" gutterBottom>
          {t('orderSuccess.confirmationEmail')}
        </Typography>

        <Button
          variant="contained"
          color="primary"
          component={RouterLink}
          to="/"
          sx={{ marginTop: '20px' }}
        >
          {t('orderSuccess.backToHome')}
        </Button>
      </Box>
    </Container>
  );
};

export default OrderSuccess;
