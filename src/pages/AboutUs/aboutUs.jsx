import React from 'react';
import DespreNoi from './Company/about_company';
import Magazine from './Company/shop';
import Livrare from './Asist/delivery';
import Garantie from './Asist/garanty';

import { Container, Box, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import './aboutus.css';

const AboutUs = () => {
  return (
    <div className="about-us">
      {/* Верхняя секция с заголовком */}
      <div className="about-us-banner">
   

        <div className="hero-text">
          <Typography variant="h2" className="hero-title">
            Hai să ne cunoaștem
          </Typography>
          <Typography variant="body1" className="hero-subtitle">
            Magazinul tău de emoții și încălțăminte.
          </Typography>
        </div>
      </div>

      

      {/* Контейнер с основным содержимым для якорей */}
      <Container maxWidth={false} disableGutters>
        <Box className="about-us-content">
          <div id="despre-noi">
            <Typography variant="h4">Despre Noi</Typography>
            <DespreNoi />
          </div>

        </Box>
      </Container>
    </div>
  );
};

export default AboutUs;
