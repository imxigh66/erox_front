import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Box } from '@mui/material';
import { Dashboard, People, ShoppingCart, Assignment, ListAlt, RateReview, ExitToApp } from '@mui/icons-material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import './dashboard.css'; // Импорт файла CSS

const DashboardPage = lazy(() => import('../../components/Dashboard/dashboard.jsx'));
const ManageUPage = lazy(() => import('../Managment/manageUser/manageUPage.jsx'));
const ManageProducts = lazy(() => import('../Managment/manageProduct/productPage.jsx'));
const ManageOrders = lazy(() => import('../Managment/mangeOrders/orderPage.jsx'));
const ReviewPage = lazy(() => import('../Managment/manageReview/reviewPage.jsx'));

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    background: {
      default: '#121212',
      paper: '#1d1d1d',
    },
    text: {
      primary: '#ffffff',
    },
  },
});

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box>
        {/* Header */}
        <header className="header">
          <div className="logo-container">
            <button className="menu-button" onClick={toggleSidebar}>
              ☰
            </button>
          </div>
          <div className="icons">
            <Link to="/" className="icon-button">
              <ExitToApp className="icon-logout" />
            </Link>
          </div>
        </header>

        {/* Main layout */}
        <Box className="admin-content">
          {/* Sidebar */}
          <Drawer
            variant="persistent"
            open={isSidebarOpen}
            className={`admin-sidebar ${isSidebarOpen ? 'open' : 'closed'}`}
          >
            <List>
              <ListItem button component={Link} to="/admin">
                <ListItemIcon>
                  <Dashboard />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Dashboard" />}
              </ListItem>
              <ListItem button component={Link} to="/admin">
                <ListItemIcon>
                  <Dashboard />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Dashboard" />}
              </ListItem>
              <ListItem button component={Link} to="/admin/manageUsers">
                <ListItemIcon>
                  <People />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Manage Users" />}
              </ListItem>
              <ListItem button component={Link} to="/admin/manageProducts">
                <ListItemIcon>
                  <ShoppingCart />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Manage Products" />}
              </ListItem>
              <ListItem button component={Link} to="/admin/manageOrders">
                <ListItemIcon>
                  <ListAlt />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Manage Orders" />}
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <Assignment />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Manage Role" />}
              </ListItem>
              <ListItem button component={Link} to="/admin/manageReviews">
                <ListItemIcon>
                  <RateReview />
                </ListItemIcon>
                {isSidebarOpen && <ListItemText primary="Manage Reviews" />}
              </ListItem>
            </List>
          </Drawer>

          {/* Main Content */}
          <Box component="main" className={`admin-main ${isSidebarOpen ? 'shifted' : ''}`}>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="manageUsers" element={<ManageUPage />} />
                <Route path="manageProducts" element={<ManageProducts />} />
                <Route path="manageOrders" element={<ManageOrders />} />
                <Route path="manageReviews" element={<ReviewPage />} />
              </Routes>
            </Suspense>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default DashboardLayout;
