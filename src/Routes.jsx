import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Content from './components/ContentHome';
import Footer from './components/Footer';
import SignIn from './pages/SignIn/SignIn';
import ShoppingListing from './pages/TestProduct/ShopListing';
import ProductDetails from './pages/TestProduct/ProductDetail';
import SignUp from './pages/SignUp/signUp.jsx'
const MainContent = () => (
  <div >
    <Content />
    <Footer />
  </div>
);

const RoutesConfig = () => (
  <Routes>
    <Route path="/signin" element={<SignIn />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/shopping-listing" element={<ShoppingListing />} />
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/" element={<MainContent />} />
  </Routes>
);

export default RoutesConfig;
