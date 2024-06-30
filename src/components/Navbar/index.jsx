import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Link as MuiLink, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';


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

const NavbarDark = () => {
  const [sticky, setSticky] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [menOpen, setMenOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const womenCategories = [
    "New In", "Sneakers", "Slides&Sandals", "Ballerinas","Loafers&Flat shose", "Pumps", "Boots"
  ];

  const menCategories = [
    "New In", "Sneakers", "Sandals & Slippers", "Loafers", "Lace-up Shoes", "Boots"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSignInClick = (event) => {
    event.preventDefault();
    navigate('/signin');
  };

  const toggleWomenCategories = () => {
    setWomenOpen(!womenOpen);
    if (menOpen) setMenOpen(false);
  };

  const toggleMenCategories = () => {
    setMenOpen(!menOpen);
    if (womenOpen) setWomenOpen(false);
  };

  const isHomeOrSignIn = location.pathname === '/' || location.pathname === '/signin';

  return (
    <div>
      <AppBar
        position="fixed"
        className={`${sticky ? 'navbar-dark sticky' : 'navbar-dark'} ${!isHomeOrSignIn ? 'navbar-black' : ''}`}
        elevation={0}
      >
        <Toolbar className="navbar-container">
          <Typography variant="h6" className="navbar-title">
            <MuiLink component={Link} to="/" color="inherit" underline="none">Erox</MuiLink>
          </Typography>
          <div className="navbar-links-icons">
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
            <MuiLink href="#" color="inherit" underline="none" onClick={handleSignInClick}>
              <PersonIcon />
            </MuiLink>
            <MuiLink component={Link} to="/saved-items" color="inherit" underline="none">
              <FavoriteIcon />
            </MuiLink>
            <MuiLink component={Link} to="/cart" color="inherit" underline="none">
              <ShoppingCartIcon />
            </MuiLink>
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
            >
              {item}
            </MuiLink>
          ))}
        </Box>
      )}
    </div>
  );
}

export default NavbarDark;
