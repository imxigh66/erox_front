import React from 'react';
import { Box, Grid, Paper, Typography, List, ListItem, ListItemIcon } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SecurityIcon from '@mui/icons-material/Security';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import './UserProfileMobile.css';
import EditAccountDetails from '../editAccountDetails';
import BillingHistory from '../Billing/BillingHistory';
import SecuritySettings from '../Security/SecuritySettings';
import TabPanel from '../tabPanel';

const UserProfileMobile = ({ handleLogout, setValue, value }) => {
  return (
    <Box sx={{ width: '100%' }} className="user-profile-mobile-container">
      {/* Навигационные иконки */}
      <Box className="user-profile-nav-mobile">
        <List component="nav" sx={{ display: 'flex', justifyContent: 'space-around', padding: '10px 0' }}>
          <ListItem button onClick={() => setValue(0)}>
            <ListItemIcon>
              <AccountCircleIcon className="icon-style-mobile" />
            </ListItemIcon>
          </ListItem>
          <ListItem button onClick={() => setValue(1)}>
            <ListItemIcon>
              <ShoppingCartIcon className="icon-style-mobile" />
            </ListItemIcon>
          </ListItem>
          <ListItem button onClick={() => setValue(2)}>
            <ListItemIcon>
              <SecurityIcon className="icon-style-mobile" />
            </ListItemIcon>
          </ListItem>
          <ListItem button onClick={handleLogout}>
            <ListItemIcon>
              <ExitToAppIcon className="icon-style-mobile" />
            </ListItemIcon>
          </ListItem>
        </List>
      </Box>

      {/* Контент */}
      <Box sx={{ flexGrow: 1, padding: '20px' }}>
        <Typography variant="h4" gutterBottom className="user-profile-title">
          Detalii cont
        </Typography>
        <Paper className="user-profile-paper" sx={{ padding: '20px' }}>
          <TabPanel value={value} index={0} className="user-profile-tab-panel">
            <Grid container spacing={3} className="user-profile-section">
              <Grid item xs={12}>
                <EditAccountDetails />
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={value} index={1} className="user-profile-tab-panel">
            <Box className="user-profile-section">
              <BillingHistory />
            </Box>
          </TabPanel>

          <TabPanel value={value} index={2} className="user-profile-tab-panel">
            <SecuritySettings />
          </TabPanel>
        </Paper>
      </Box>
    </Box>
  );
};

export default UserProfileMobile;
