import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Content from './components/ContentHome';
import Footer from './components/Footer';
import SignIn from './pages/SignIn/SignIn';
import ShoppingListing from './pages/TestProduct/ShopListing';
import ProductDetails from './pages/TestProduct/ProductDetail.jsx';
import SignUp from './pages/SignUp/signUp.jsx';
import SavedItems from './pages/Wishlist/wishlist.jsx'; // Убедитесь, что путь правильный
import Cart from './pages/Cart/cart.jsx';
import UserAccount from './User/userProfile.jsx';
import DashboardPage from './admin/pages/Dashboard/dashboard.jsx';
import manageUPage from './admin/pages/Managment/manageUser/manageUPage.jsx';
import AboutUsPage from './pages/AboutUs/aboutUs.jsx';
import Checkout from './pages/Checkout/checkot.jsx';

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
    <Route path="/saved-items" element={<SavedItems />} />
    <Route path="/checkout" element={<Checkout/>} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/about-us" element={<AboutUsPage />} />
    <Route path="/account" element={<UserAccount />} />
    <Route path="/admin/*" element={<DashboardPage />} />
    <Route path="/" element={<MainContent />} />
  </Routes>
);

export default RoutesConfig;
