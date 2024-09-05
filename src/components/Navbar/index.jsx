import React, { useState, useEffect } from 'react';
import NavbarMain from './NavbarMain';
import NavbarSections from './NavbarSections';
import MobileNavbar from './MobileNavbar';

const Navbar = ({ onCartClick }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <MobileNavbar onCartClick={onCartClick} />
      ) : (
        <>
          <NavbarMain onCartClick={onCartClick} />
          <NavbarSections />
        </>
      )}
    </>
  );
};

export default Navbar;

