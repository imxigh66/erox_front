import React from 'react';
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
        <button className="icon-button">
          <i className="icon-live"></i>
        </button>
        <button className="icon-button">
          <i className="icon-translate"></i>
        </button>
        <button className="icon-button">
          <i className="icon-notification"></i>
        </button>
        <button className="icon-button">
          <i className="icon-fullscreen"></i>
        </button>
        <div className="profile">
          <img src="path_to_profile_image.jpg" alt="Profile" />
        </div>
        <button className="icon-button">
          <i className="icon-settings"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;
