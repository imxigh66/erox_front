import React from 'react';
import { Box, Grid, Paper, Tabs, Tab, Typography } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import EditAccountDetails from './editAccountDetails';
import TabPanel from './tabPanel';
import BillingHistory from './Billing/BillingHistory';
import SecuritySettings from './Security/SecuritySettings';
import './userProfile.css'; // Импорт CSS файла

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212',
      paper: '#1d1d1d',
    },
    text: {
      primary: '#ffffff',
      secondary: '#bbbbbb',
    },
  },
  typography: {
    allVariants: {
      color: '#ffffff', // Все тексты будут белыми
    },
  },
});

const UserProfile = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ width: '100%' }} className="user-profile-container">
        <Typography variant="h4" gutterBottom className="user-profile-title">
          Account
        </Typography>
        <Paper className="user-profile-paper">
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="primary"
            className="user-profile-tabs"
          >
            <Tab label="Profile" />
            <Tab label="Billing" />
            <Tab label="Security" />
          </Tabs>
          <TabPanel value={value} index={0} className="user-profile-tab-panel">
            <Grid container spacing={3} className="user-profile-section">
              <Grid item xs={12} md={8}>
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
    </ThemeProvider>
  );
};

export default UserProfile;
