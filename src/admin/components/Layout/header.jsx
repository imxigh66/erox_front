import React from 'react';
import { Link } from 'react-router-dom';
import './header.css'; // Добавьте соответствующий CSS

const Header = ({ toggleSidebar }) => {
  return (
    <header className="header">
      <div className="logo-container">
        <button className="menu-button" onClick={toggleSidebar}>
          ☰ {/* Иконка меню (три линии) */}
        </button>
      </div>
      <div className="search-bar">
        <input type="text" placeholder="Search" />
        <button className="search-button">
          <i className="icon-filter"></i>
        </button>
      </div>
      <div className="icons">
        <Link to="/" className="icon-button">
          <i className="icon-logout"></i> {/* Иконка выхода */}
        </Link>
      </div>
    </header>
  );
};

export default Header;
