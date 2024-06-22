import React from 'react';
import NavbarDark from './components/Navbar';
import Content from './components/ContentHome';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  return (
    <div className="app">
      <div className="app-background"></div> {/* Обертка для фона */}
      <NavbarDark />
      <Content />
      <Footer />
    </div>
  );
}

export default App;
