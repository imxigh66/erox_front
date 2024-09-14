import React, { useState, useEffect } from 'react';
import { Box, Grid, Paper, Tabs, Tab, Typography, Button, List, ListItem, ListItemText, Avatar, ListItemIcon } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import EditAccountDetails from './editAccountDetails';
import TabPanel from './tabPanel';
import BillingHistory from './Billing/BillingHistory';
import SecuritySettings from './Security/SecuritySettings';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SecurityIcon from '@mui/icons-material/Security';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import './userProfile.css';
import { getCurrentUser } from '../../Api/authApi';
import { Logout } from '../../Api/authApi';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';


const customTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#ffffff',
      paper: '#f7f7f7',
    },
    text: {
      primary: '#000000',
      secondary: '#555555',
    },
  },
  typography: {
    fontFamily: 'Poppins, Arial, sans-serif ',
    allVariants: {
      color: '#000000',
    },
  },
});

const UserProfile = () => {
  const [value, setValue] = React.useState(0);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getCurrentUser(); // Предположим, что это API возвращает данные пользователя
        if (response.data) {
          setUserName(response.data.firstname || 'User'); // Извлекаем имя пользователя
        }
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };

    fetchUserData();
  }, []);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleLogout = async () => {
    try {
      // Отправляем запрос на сервер для удаления куки
      await Logout();
  
      // Удаление токена с клиентской стороны, если токен был установлен на клиенте
      Cookies.remove('AuthToken'); // Убедитесь, что имя куки совпадает с тем, которое вы используете
      alert('Вы успешно вышли из аккаунта');
      // Перенаправляем пользователя на страницу входа
      navigate('/signin');
    } catch (error) {
      console.error('Error during logout', error);
    }
  };
  return (
    <ThemeProvider theme={customTheme}>
      <Box sx={{ display: 'flex', width: '100%' }} className="user-profile-container">
        {/* Sidebar */}
        <Box sx={{ width: '300px', bgcolor: 'background.paper', borderRight: '1px solid #ddd', padding: '20px' }} className="user-profile-nav">
          <Avatar sx={{ width: 80, height: 80, marginBottom: 2 }}>{userName.charAt(0)}</Avatar> {/* Первая буква имени */}
          <Typography variant="h6" gutterBottom>
            Bună, {userName} {/* Здесь отображается имя пользователя */}
          </Typography>
          <List component="nav">
            <ListItem 
              button 
              onClick={() => setValue(0)} 
              sx={{
                '&:hover': {
                  borderBottom: '2px solid #90caf9',
                },
              }}
            >
              <ListItemIcon>
                <AccountCircleIcon style={{ color: 'black' }}/>
              </ListItemIcon>
              <ListItemText primary="Detalii cont" />
            </ListItem>
            <ListItem 
              button 
              onClick={() => setValue(1)} 
              sx={{
                '&:hover': {
                  borderBottom: '2px solid #90caf9',
                },
              }}
            >
              <ListItemIcon>
                <ShoppingCartIcon style={{ color: 'black' }}/>
              </ListItemIcon>
              <ListItemText primary="Comenzile mele" />
            </ListItem>
            <ListItem 
              button 
              onClick={() => setValue(2)} 
              sx={{
                '&:hover': {
                  borderBottom: '2px solid #90caf9',
                },
              }}
            >
              <ListItemIcon>
                <SecurityIcon style={{ color: 'black' }}/>
              </ListItemIcon>
              <ListItemText primary="Securitate" />
            </ListItem>
            <ListItem 
              button 
              onClick={handleLogout} 
              sx={{
                '&:hover': {
                  borderBottom: '2px solid #90caf9',
                },
              }}
            >
              <ListItemIcon>
                <ExitToAppIcon style={{ color: 'black' }}/>
              </ListItemIcon>
              <ListItemText primary="Deconectare" />
            </ListItem>
          </List>
        </Box>

        {/* Content */}
        <Box sx={{ flexGrow: 1, padding: '20px' }}>
          <Typography variant="h4" gutterBottom className="user-profile-title">
            Detalii cont
          </Typography>
          <Paper className="user-profile-paper" sx={{ padding: '20px' }}>
            <TabPanel value={value} index={0} className="user-profile-tab-panel">
              <Grid container spacing={3} className="user-profile-section">
                <Grid item xs={12} md={8}>
                  <EditAccountDetails />
                </Grid>
              </Grid>
            </TabPanel>
            
            <TabPanel value={value} index={1} className="user-profile-tab-panel">
              <Box className="user-profile-section">
                <BillingHistory /> {/* История заказов */}
              </Box>
            </TabPanel>
            <TabPanel value={value} index={2} className="user-profile-tab-panel">
              <SecuritySettings /> {/* Безопасность */}
            </TabPanel>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default UserProfile;
