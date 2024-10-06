import React, { useState } from 'react';
import { AppBar, Toolbar, IconButton, Drawer, List, ListItem, ListItemText, Box, Menu, MenuItem, Link as MuiLink } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'; // Иконка стрелки вниз
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LanguageIcon from '@mui/icons-material/Language';
import { Link, useNavigate } from 'react-router-dom';
import Flag from 'react-world-flags';
import { useTranslation } from 'react-i18next'; 
import './MobileNavbar.css';

const MobileNavbar = ({ onCartClick }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showWomenCategories, setShowWomenCategories] = useState(false);
  const [showMenCategories, setShowMenCategories] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(); 

  const languages = [
    { code: 'en', name: 'English', flag: 'GB' },
    { code: 'it', name: 'Italian', flag: 'IT' },
    { code: 'ru', name: 'Russian', flag: 'RU' },
    { code: 'ro', name: 'Romanian', flag: 'RO' }
  ];

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
    if (!open) {
      setShowWomenCategories(false);
      setShowMenCategories(false);
    }
  };

  const handleCategoryClick = (category, sex) => {
    const formattedCategory = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    navigate(`/shopping-listing?category=${formattedCategory}&sex=${sex}`);
    setDrawerOpen(false); // Закрываем меню после клика
  };

  const toggleWomenCategories = (event) => {
    event.stopPropagation(); // предотвращаем закрытие панели
    setShowWomenCategories(!showWomenCategories);
    setShowMenCategories(false);
  };

  const toggleMenCategories = (event) => {
    event.stopPropagation(); // предотвращаем закрытие панели
    setShowMenCategories(!showMenCategories);
    setShowWomenCategories(false);
  };

  const handleLanguageClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageClose = () => {
    setAnchorEl(null);
  };

  const handleSignInOrAccountClick = () => {
    navigate('/signin');
  };

  const handleLanguageChange = (languageCode) => {
    i18n.changeLanguage(languageCode); // Меняем язык
    setAnchorEl(null); // Закрываем меню
  };

  const categoriesList = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {/* Кнопка Femei с иконкой стрелки */}
        <ListItem button onClick={toggleWomenCategories}>
          <ListItemText 
            primary={t("women")}
            style={{ 
              fontFamily: 'Georgia, serif', 
              color: 'white', 
              fontSize: '18px',
              textTransform: 'uppercase'
            }} 
          />
          <ExpandMoreIcon style={{ color: 'white' }} /> {/* Иконка стрелки */}
        </ListItem>
        {showWomenCategories && (
          <Box>
            {[
              { name: 'Boots', sex: 0 },
              { name: 'Cizme', sex: 0 }
            ].map((item) => (
              <ListItem button key={item.name} onClick={() => handleCategoryClick(item.name, item.sex)}>
                <ListItemText 
                  primary={t(item.name)} 
                  style={{ 
                    fontFamily: 'Georgia, serif', 
                    color: 'white', 
                    fontSize: '15px',
                    paddingLeft: '20px' 
                  }} 
                />
              </ListItem>
            ))}
          </Box>
        )}

        {/* Кнопка Barbati с иконкой стрелки */}
        <ListItem button onClick={toggleMenCategories}>
          <ListItemText 
            primary={t("men")}
            style={{ 
              fontFamily: 'Georgia, serif', 
              color: 'white', 
              fontSize: '18px',
              textTransform: 'uppercase'
            }} 
          />
          <ExpandMoreIcon style={{ color: 'white' }} /> {/* Иконка стрелки */}
        </ListItem>
        {showMenCategories && (
          <Box>
            {[
              { name: 'Ghete', sex: 1 },
              { name: 'Pantofi', sex: 1 }
            ].map((item) => (
              <ListItem button key={item.name} onClick={() => handleCategoryClick(item.name, item.sex)}>
                <ListItemText 
                  primary={t(item.name)} 
                  style={{ 
                    fontFamily: 'Georgia, serif', 
                    color: 'white', 
                    fontSize: '15px',
                    paddingLeft: '20px' 
                  }} 
                />
              </ListItem>
            ))}
          </Box>
        )}

        {/* Кнопка About Us */}
        <ListItem button component={Link} to="/about-us">
          <ListItemText 
            primary={t("aboutUs")}
            style={{ 
              fontFamily: '"Georgia", serif', 
              color: 'white', 
              fontSize: '18px',
              textTransform: 'uppercase'
            }} 
          />
        </ListItem>

        {/* Кнопка GiftCard */}
        <ListItem button onClick={() => handleCategoryClick('GiftVaucher', 2)}>
          <ListItemText 
            primary={t("giftCard")}
            style={{ 
              fontFamily: '"Georgia", serif', 
              color: 'white', 
              fontSize: '18px',
              textTransform: 'uppercase'
            }} 
          />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" className="navbar-dark" elevation={0} style={{ zIndex: 1000 }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
          <MuiLink 
            component={Link} 
            to="/" 
            className="navbar-title"
            style={{ 
              fontFamily: '"Playfair Display", serif', 
              fontSize: '25px', 
              color: 'white', 
              textDecoration: 'none', 
              textTransform: 'uppercase' 
            }}
          >
            Erox
          </MuiLink>
          <div className="left-section">
            <LanguageIcon className="language-icon" onClick={handleLanguageClick} />
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleLanguageClose}
            >
              {languages.map((language) => (
                <MenuItem 
                  key={language.code} 
                  onClick={() => handleLanguageChange(language.code)} // Изменение языка при нажатии
                >
                  <Flag code={language.flag} height="16" /> {language.name}
                </MenuItem>
              ))}
            </Menu>
            <MuiLink href="#" color="inherit" underline="none" onClick={handleSignInOrAccountClick}>
              <PersonIcon />
            </MuiLink>
            <MuiLink component={Link} to="/saved-items" color="inherit" underline="none">
              <FavoriteIcon />
            </MuiLink>
            <IconButton edge="end" color="inherit" onClick={onCartClick}>
              <ShoppingCartIcon />
            </IconButton>
          </div>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {categoriesList('left')}
      </Drawer>
    </>
  );
};

export default MobileNavbar;
