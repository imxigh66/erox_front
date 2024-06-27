import React, { useState } from 'react';
import { Box } from '@mui/material';
import Header from '../../components/Layout/header.jsx';
import Sidebar from '../../components/Layout/sidebar.jsx';
import Dashboard from '../../components/Dashboard/dashboard.jsx';
import './dashboard.css'; // Import CSS file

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
          <Dashboard />
        </Box>
      </Box>
    </Box>
  );
}

export default DashboardPage;
