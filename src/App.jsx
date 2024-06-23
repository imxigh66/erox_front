import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavbarDark from './components/Navbar';
import Content from './components/ContentHome';
import Footer from './components/Footer';
import SignIn from './pages/SignIn/SignIn';
import ShoppingListing from './pages/SignIn/Product/ShopListing/Shop'
import './App.css';

const App = () => {
  return (
    <div className="app">
      <div className="app-background"></div>
      <NavbarDark />
      <div className="content-and-footer">
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/" element={<MainContent />} />
          <Route path="/shopping-listing" element={<ShoppingListing />} />

        </Routes>
      </div>
    </div>
  );
};

const MainContent = () => (
  <div className="content">
    <Content />
    <Footer />
  </div>
);

export default App;
