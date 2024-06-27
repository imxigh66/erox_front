import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Dashboard, People, ShoppingCart, Assignment, ListAlt,RateReview } from '@mui/icons-material'; // Импортируем ListAlt для иконки заказов
import { Link } from 'react-router-dom';
import './sidebar.css';

function Sidebar({ isSidebarOpen }) {
  return (
    <Drawer
      variant="persistent"
      open={isSidebarOpen}
      className={`admin-sidebar ${isSidebarOpen ? 'open' : 'closed'}`}
    >
      <List>
        <ListItem button component={Link} to="/admin">
          <ListItemIcon sx={{ color: 'black' }}>
            <Dashboard />
          </ListItemIcon>
          <ListItemText primary="Dashboard" sx={{ color: 'black' }} />
        </ListItem>
        <ListItem button component={Link} to="/admin/manageUsers">
          <ListItemIcon sx={{ color: 'black' }}>
            <People />
          </ListItemIcon>
          <ListItemText primary="Manage Users" sx={{ color: 'black' }} />
        </ListItem>
        <ListItem button component={Link} to="/admin/manageProducts">
          <ListItemIcon sx={{ color: 'black' }}>
            <ShoppingCart />
          </ListItemIcon>
          <ListItemText primary="Manage Products" sx={{ color: 'black' }} />
        </ListItem>
        <ListItem button component={Link} to="/admin/manageOrders">
          <ListItemIcon sx={{ color: 'black' }}>
            <ListAlt />
          </ListItemIcon>
          <ListItemText primary="Manage orders" sx={{ color: 'black' }} />
        </ListItem>
        <ListItem button>
          <ListItemIcon sx={{ color: 'black' }}>
            <Assignment />
          </ListItemIcon>
          <ListItemText primary="Manage role" sx={{ color: 'black' }} />
        </ListItem>
        <ListItem button component={Link} to="/admin/manageReviews">
          <ListItemIcon sx={{ color: 'black' }}>
            <RateReview />
          </ListItemIcon>
          <ListItemText primary="Manage Reviews" sx={{ color: 'black' }} />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;
