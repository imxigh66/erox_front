// src/pages/Account/Account.jsx
import React, { useState } from 'react';
import { Container, Box, Typography, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { AccountBox, HelpOutline, LocalOffer, LocationOn, Payment, Person, ExitToApp } from '@mui/icons-material';
import MyOrders from './myOrders/myOrders';
import MyDetails from './myDetails/myDetail';
import './useraccount.css';

const Account = () => {
  const [selectedSection, setSelectedSection] = useState('my-orders');

  const renderSection = () => {
    switch (selectedSection) {
      case 'my-orders':
        return <MyOrders />;
      case 'my-details':
        return <MyDetails />;
      // Добавьте другие секции здесь при необходимости
      default:
        return <MyOrders />;
    }
  };

  return (
    <Container component="main" maxWidth="lg">
      <Box sx={{ display: 'flex', mt: 4 }}>
        <Box sx={{ width: '25%', mr: 4 }}>
          <Typography variant="h6" gutterBottom>
            Hi, User Name
          </Typography>
          <List component="nav">
            <ListItem button selected={selectedSection === 'my-orders'} onClick={() => setSelectedSection('my-orders')}>
              <ListItemIcon>
                <AccountBox />
              </ListItemIcon>
              <ListItemText primary="My Orders" />
            </ListItem>
            <ListItem button selected={selectedSection === 'my-details'} onClick={() => setSelectedSection('my-details')}>
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="My Details" />
            </ListItem>
            <ListItem button>
              <ListItemIcon>
                <ExitToApp />
              </ListItemIcon>
              <ListItemText primary="Sign out" />
            </ListItem>
          </List>
        </Box>
        <Box sx={{ width: '75%' }}>
          {renderSection()}
        </Box>
      </Box>
    </Container>
  );
};

export default Account;
