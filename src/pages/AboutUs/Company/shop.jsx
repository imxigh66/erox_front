import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next'; // Импортируем хук для переводов
import googleImage from '../../../assets/google_erox.jpg';
import './shop.css';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#000',
    },
  },
});

const Shop = () => {
  const { t } = useTranslation(); // Используем хук для переводов

  return (
    <ThemeProvider theme={theme}>
      <Box className="shop-container">
        {/* Встраиваемая карта Google Maps с координатами Erox */}
        <div className="shop-map">
          <iframe
            title="Erox Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2718.3361941844116!2d28.8228517!3d47.0317071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97bebbbf75493%3A0xb7c7d32c66bb46f7!2sErox!5e0!3m2!1sen!2s!4v1694208592465!5m2!1sen!2s"
            width="1500"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        
        {/* Основной контейнер для изображения и текста */}
        <Box className="shop-content">
          {/* Фотография магазина */}
          <div className="shop-image">
            <img src={googleImage} alt="Erox Store" className="erox-store-image" />
          </div>

          {/* Адрес, рейтинг и расписание */}
          <Box className="shop-details">
            <Typography variant="h6" className="shop-subtitle">
              {t('address')}
            </Typography>
            <Typography variant="body1" className="shop-address-text">
              Bulevardul Ștefan cel Mare și Sfînt 182, <br />
              MD-2004, Chișinău, Moldova
            </Typography>

            <Typography variant="body1" className="shop-schedule">
              {t('mondaySaturday')}, {t('sunday')}
            </Typography>
            <Typography variant="body1" className="shop-phone">
              {t('phone')}: 0690 06 000
            </Typography>

            {/* Кнопка для открытия карты */}
            <Button
              href="https://www.google.com/maps/place/Erox/@47.0317071,28.8228517,17z/data=!3m1!4b1!4m6!3m5!1s0x40c97bebbbf75493:0xb7c7d32c66bb46f7!8m2!3d47.0317071!4d28.8228517!16s%2Fg%2F11kbyt7r31?entry=ttu&g_ep=EgoyMDI0MDkwMy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              sx={{
                backgroundColor: '#000',
                color: '#fff',
                '&:hover': {
                  backgroundColor: '#333',
                },
                padding: '10px 20px',
                fontSize: '1rem',
                borderRadius: '4px',
                textTransform: 'none',
              }}
            >
              {t('showMap')}
            </Button>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Shop;
