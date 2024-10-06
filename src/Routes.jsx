import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Content from './components/ContentHome';
import Footer from './components/Footer';
import SignIn from './pages/SignIn/SignIn';
import ShoppingListing from './pages/TestProduct/ShopListing';
import ProductDetails from './pages/TestProduct/ProductDetail.jsx';

import SavedItems from './pages/Wishlist/wishlist.jsx'; // Убедитесь, что путь правильный

import UserAccount from './User/userProfile.jsx';
import DashboardPage from './admin/pages/Dashboard/dashboard.jsx';
import manageUPage from './admin/pages/Managment/manageUser/manageUPage.jsx';
import AboutUsPage from './pages/AboutUs/aboutUs.jsx';
import Checkout from './pages/Checkout/checkot.jsx';
import Shop from './pages/AboutUs/Company/shop.jsx';
import Delivery from './pages/AboutUs/Asist/delivery.jsx';
import Garanty from './pages/AboutUs/Asist/garanty.jsx';
import OrderSuccess from './pages/Checkout/OrderSuccess.jsx';


const MainContent = () => (
  <div >
    <Content />
   
  </div>
);

const RoutesConfig = () => (
  <Routes>
    <Route path="/signin" element={<SignIn />} />
    <Route path="/shopping-listing" element={<ShoppingListing />} />
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/saved-items" element={<SavedItems />} />
    <Route path="/checkout" element={<Checkout/>} />
    <Route path="/ordersuccess" element={<OrderSuccess/>} />
    <Route path="/about-us" element={<AboutUsPage />} />
    <Route path="/shop" element={<Shop />} />
    <Route path="/delivery" element={<Delivery />} />
    <Route path="/garanty" element={<Garanty />} />
    <Route path="/account" element={<UserAccount />} />
    <Route path="/admin/*" element={<DashboardPage />} />
    <Route path="/" element={<MainContent />} />
  </Routes>
);

export default RoutesConfig;
