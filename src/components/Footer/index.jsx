import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import './Footer.css';

const Footer = () => {
  return (
    <Box component="footer" className="footer">
      <Container className="footer-content">
        <Box className="footer-section">
          <Typography variant="h6">About Us</Typography>
          <Typography variant="body2">We are dedicated to providing the best quality footwear.</Typography>
        </Box>
        <Box className="footer-section">
          <Typography variant="h6">Contact</Typography>
          <Typography variant="body2">Email: info@erox.com</Typography>
        </Box>
        <Box className="footer-section">
          <Typography variant="h6">Follow Us</Typography>
          <Typography variant="body2">Facebook | Twitter | Instagram</Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
