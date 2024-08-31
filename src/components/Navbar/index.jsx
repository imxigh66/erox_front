import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Link as MuiLink, Box, Menu, MenuItem } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LanguageIcon from '@mui/icons-material/Language';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Flag from 'react-world-flags';
import './Navbar.css';
import logo from '../../assets/eroxban-removebg-preview.png'; // Импорт логотипа
import { getCurrentUser } from '../../../Api/authApi'; 
import IconButton from '@mui/material/IconButton';


const Search = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  borderRadius: theme.shape.borderRadius,
  padding: '0 10px',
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

const NavbarDark = ({ onCartClick }) => {
  const [sticky, setSticky] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [menOpen, setMenOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  const womenCategories = [
    "New In", "Sneakers", "Slides&Sandals", "Ballerinas", "Loafers&Flat shose", "Pumps", "Boots"
  ];

  const menCategories = [
    "New In", "Sneakers", "Sandals & Slippers", "loafers", "Lace-up Shoes", "Boots"
  ];

  // Обработчик клика по категории
  const handleCategoryClick = (category) => {
    const formattedCategory = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    navigate(`/shopping-listing?category=${formattedCategory}`);
};
  const languages = [
    { code: 'EN', name: 'English', flag: 'GB' },
    { code: 'IT', name: 'Italian', flag: 'IT' },
    { code: 'RU', name: 'Russian', flag: 'RU' },
    { code: 'RO', name: 'Romanian', flag: 'RO' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getCurrentUser();
        setCurrentUser(response.data || null);  // Сохраняем данные текущего пользователя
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
 

  const toggleWomenCategories = () => {
    setWomenOpen(!womenOpen);
    if (menOpen) setMenOpen(false);
  };

  const toggleMenCategories = () => {
    setMenOpen(!menOpen);
    if (womenOpen) setWomenOpen(false);
  };

  const handleLanguageClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageClose = () => {
    setAnchorEl(null);
  };

  const isHomeOrSignIn = location.pathname === '/' || location.pathname === '/signin';

  return (
    <div>
      <AppBar position="fixed" className={`${sticky ? 'navbar-dark sticky' : 'navbar-dark'} ${!isHomeOrSignIn ? 'navbar-black' : ''}`} elevation={0}>
        <Toolbar className="navbar-container">
          <Box className="navbar-logo">
            <MuiLink component={Link} to="/" color="inherit" underline="none">
              <img src={logo} alt="Erox" className="navbar-logo-image" />
            </MuiLink>
          </Box>
          <div className="navbar-links-icons">
            <LanguageIcon className="language-icon" onClick={handleLanguageClick} />
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleLanguageClose}
            >
              {languages.map((language) => (
                <MenuItem key={language.code} onClick={handleLanguageClose}>
                  <Flag code={language.flag} height="16" /> {language.name}
                </MenuItem>
              ))}
            </Menu>
            <div className="dropdown">
              <button className="dropdown-button" onClick={toggleWomenCategories}>Women</button>
            </div>
            <div className="dropdown">
              <button className="dropdown-button" onClick={toggleMenCategories}>Men</button>
            </div>
            <MuiLink component={Link} to="/about-us" color="inherit" underline="none">About us</MuiLink>
            <Search className="search">
              <SearchIconWrapper className="search-icon">
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase className="styled-input-base" placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
            </Search>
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

      {womenOpen && (
        <Box className="dropdown-box" sx={{ marginTop: '10px' }}>
          {womenCategories.map((item) => (
            <MuiLink
              component={Link}
              to={`/shopping-listing?category=${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              color="inherit"
              key={item}
              className="dropdown-link"
              onClick={() => handleCategoryClick(item)} // Фильтрация при клике на категорию
            >
              {item}
            </MuiLink>
          ))}
        </Box>
      )}

      {menOpen && (
        <Box className="dropdown-box" sx={{ marginTop: '10px' }}>
          {menCategories.map((item) => (
            <MuiLink
              component={Link}
              to={`/shopping-listing?category=${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              color="inherit"
              key={item}
              className="dropdown-link"
              onClick={() => handleCategoryClick(item)} // Фильтрация при клике на категорию
            >
              {item}
            </MuiLink>
          ))}
        </Box>
      )}
    </div>
  );
};

export default NavbarDark;
