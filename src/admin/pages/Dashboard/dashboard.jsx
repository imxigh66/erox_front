import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import Header from '../../components/Layout/header.jsx';
import Sidebar from '../../components/Layout/sidebar.jsx';
import Dashboard from '../../components/Dashboard/dashboard.jsx';
import ManageUPage from '../Managment/manageUser/manageUPage.jsx';
import './dashboard.css'; // Импорт файла CSS
import ManageProducts from '../Managment/manageProduct/productPage.jsx';
import ManageOrders from '../Managment/mangeOrders/orderPage.jsx';
import ReviewPage from '../Managment/manageReview/reviewPage.jsx';
function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Box>
      <Header toggleSidebar={toggleSidebar} />
      <Box className="admin-content">
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <Box component="main" className={`admin-main ${isSidebarOpen ? 'shifted' : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="manageUsers" element={<ManageUPage />} />
            <Route path="manageProducts" element={<ManageProducts />} />
            <Route path="manageOrders" element={<ManageOrders />} />
            <Route path="manageReviews" element={<ReviewPage />} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardPage;
