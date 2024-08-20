// src/App.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import NavbarDark from './components/Navbar';
import RoutesConfig from './Routes';
import './App.css';

const App = () => {
  const location = useLocation();

  return (
    <div className="app">
      {(location.pathname === '/' || location.pathname === '/signin' || location.pathname === '/signup' || location.pathname === '/about-us') && (
        <div className="app-background"></div>
      )}
      {/* Условие для отображения Navbar на всех страницах, кроме админки */}
      {!location.pathname.startsWith('/admin') && <NavbarDark />}
      <div className="content-and-footer">
        <RoutesConfig />
      </div>
    </div>
  );
};

export default App;
