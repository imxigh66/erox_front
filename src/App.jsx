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
  

  return (
    <div className="app">
      {(location.pathname === '/' || location.pathname === '/signin' 
       || location.pathname === '/product/:id'|| location.pathname === '/signup' || location.pathname === '/checkout' 
       || location.pathname === '/about-us' || location.pathname === '/account' || location.pathname === '/saved-items') && (
        <div className="app-background"></div>
      )}
      {/* Условие для отображения Navbar на всех страницах, кроме админки */}
      {!location.pathname.startsWith('/admin')  && <NavbarDark onCartClick={handleCartOpen}/>}
      <Cart isOpen={cartOpen} onClose={handleCartClose} />
      <div className={location.pathname.startsWith('/product/') ? "content-and-footer" : "content-and-footer-home"}>
    <RoutesConfig handleCartOpen={handleCartOpen} />
</div>

      
      {/* Условие для отображения Footer на всех страницах, кроме signin, signup и админки */}
      {!['/signin', '/signup'].includes(location.pathname) && !location.pathname.startsWith('/admin') && <Footer />}
    </div>
  );
};

export default App;
