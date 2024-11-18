import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import NavbarDark from './components/Navbar';
import RoutesConfig from './Routes';
import Footer from './components/Footer'; // Импортируем Footer
import './App.css';
import Cart from './pages/Cart/cart'; // ваш компонент Cart



const App = () => {
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);

  const handleCartOpen = () => {
    setCartOpen(true);
  };

  const handleCartClose = () => {
    setCartOpen(false);
  };

  // Функция для определения класса content-and-footer на основе текущего пути
  const getContentAndFooterClass = () => {
    switch (location.pathname) {
      case '/':
        return 'content-and-footer-home';
      case '/product/:id':
        return 'content-and-footer-product';
      case '/checkout':
        return 'content-and-footer-checkout';
      case '/about-us':
        return 'content-and-footer-about';
      case '/account':
        return 'content-and-footer-account';
      case '/signin':
        return 'content-and-footer-signin';
      case '/shop':
        return 'content-and-footer-shop';
      case '/saved-items':
        return 'content-and-footer-saved-items';
      case '/garanty':
        return 'content-and-footer-garanty';
      case '/ordersuccess':
        return 'content-and-footer-ordersuccess';
      default:
        return 'content-and-footer';
    }
  };

  return (
    <div className="app">
      {(location.pathname === '/' || location.pathname === '/signin' 
       || location.pathname === '/product/:id' || location.pathname === '/signup' || location.pathname === '/checkout' 
       || location.pathname === '/about-us' || location.pathname === '/account' || location.pathname === '/saved-items') && (
        <div className="app-background"></div>
      )}
      {/* Условие для отображения Navbar на всех страницах, кроме админки */}
      {!location.pathname.startsWith('/admin') && <NavbarDark onCartClick={handleCartOpen} />}
      <Cart isOpen={cartOpen} onClose={handleCartClose} />

      {/* Применяем разные классы для каждой страницы */}
      <div className={getContentAndFooterClass()}>
        <RoutesConfig handleCartOpen={handleCartOpen} />
      </div>

      {/* Условие для отображения Footer на всех страницах, кроме signin, signup и админки */}
      {!['/signin', '/signup'].includes(location.pathname) && !location.pathname.startsWith('/admin') && <Footer />}
    </div>
  );
};

export default App;
