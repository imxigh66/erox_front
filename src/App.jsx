import React from 'react';
import NavbarDark from './components/Navbar';
import RoutesConfig from './Routes';
import './App.css';

const App = () => {
  return (
    <div className="app">
      <div className="app-background"></div>
      <NavbarDark />
      <div className="content-and-footer">
        <RoutesConfig />
      </div>
    </div>
  );
};

export default App;
