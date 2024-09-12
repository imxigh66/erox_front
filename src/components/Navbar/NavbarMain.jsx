import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Link as MuiLink, Menu, MenuItem, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LanguageIcon from '@mui/icons-material/Language';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Flag from 'react-world-flags';
import { getCurrentUser } from '../../../Api/authApi'; 
import { useTranslation } from 'react-i18next'; // Добавляем useTranslation
import './Navbar.css';

const Search = styled('div')(({ theme, expanded }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  borderRadius: theme.shape.borderRadius,
  padding: expanded ? '0 10px' : '0',
  width: expanded ? 'auto' : '40px',
  transition: 'width 0.3s ease',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1),
  height: '100%',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'white',
  '& .MuiInputBase-input': {
    paddingLeft: `calc(1em + ${theme.spacing(2)})`,
    transition: theme.transitions.create('width'),
    width: '12ch',
    [theme.breakpoints.up('md')]: {
      width: '25ch',
    },
  },
}));

const NavbarMain = ({ onCartClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const { t, i18n } = useTranslation(); // Используем хук для работы с переводами
  const navigate = useNavigate();
  const location = useLocation();

  const isHomeOrSignIn = location.pathname === '/' || location.pathname === '/signin';

  const languages = [
    { code: 'en', name: 'English', flag: 'GB' },
    { code: 'it', name: 'Italian', flag: 'IT' },
    { code: 'ru', name: 'Russian', flag: 'RU' },
    { code: 'ro', name: 'Romanian', flag: 'RO' }
  ];

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUser(response.data || null);
      } catch (error) {
        console.error('Error fetching current user:', error);
        setCurrentUser(null);
      }
    };

    fetchCurrentUser();
  }, []);

  const handleSignInOrAccountClick = () => {
    if (currentUser) {
      navigate('/account');
    } else {
      navigate('/signin');
    }
  };

  const handleLanguageClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageClose = () => {
    setAnchorEl(null);
  };
  const handleLanguageChange = (languageCode) => {
    console.log(`Changing language to: ${languageCode}`); // Убедитесь, что выводите нужный язык
    i18n.changeLanguage(languageCode); // Меняем язык
    setAnchorEl(null); // Закрываем меню
  };
  

  const toggleSearchExpand = () => {
    setSearchExpanded((prev) => !prev);
  };

  return (
    <AppBar position="fixed" className="navbar-dark" elevation={0} style={{ zIndex: 1000 }}>
      <Toolbar className="navbar-container">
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
       

          <Search expanded={searchExpanded} onClick={toggleSearchExpand}>
            <SearchIconWrapper className="search-icon">
              <SearchIcon />
            </SearchIconWrapper>
            {searchExpanded && (
              <StyledInputBase
                className="styled-input-base"
                placeholder={t('search')} // Используем перевод для поиска
                inputProps={{ 'aria-label': 'search' }}
              />
            )}
          </Search>
        </div>

        <MuiLink 
          component={Link} 
          to="/" 
          className="navbar-title"
          style={{ 
            fontFamily: '"Playfair Display", serif', 
            fontSize: '25px', 
            color: 'white', 
            textDecoration: 'none', 
            textTransform: 'uppercase',
            textAlign: 'center',
            flexGrow: 1,
          }}
        >
          Erox
        </MuiLink>

        <div className="right-section">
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
  );
};

export default NavbarMain;
