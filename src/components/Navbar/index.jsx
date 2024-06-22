import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Link } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSignInClick = () => {
    navigate('/signin');
  };

  return (
    <AppBar position="fixed" className={sticky ? 'navbar-dark sticky' : 'navbar-dark'} elevation={0}>
      <Toolbar className="navbar-container">
        <Typography variant="h6" className="navbar-title">
          <Link href="/" color="inherit" underline="none">Erox</Link>
        </Typography>
        <div className="navbar-links-icons">
          <Link href="#" color="inherit" underline="none">Women</Link>
          <Link href="#" color="inherit" underline="none">Men</Link>
          <Link href="#" color="inherit" underline="none">About us</Link>
          <Link href="#" color="inherit" underline="none">Sale</Link>
          <Link href="#" color="inherit" underline="none">New & Trending</Link>
          <Search className="search">
            <SearchIconWrapper className="search-icon">
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase className="styled-input-base" placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
          </Search>
          <Link href="#" color="inherit" underline="none" onClick={handleSignInClick}>
            <PersonIcon />
          </Link>
          <Link href="#" color="inherit" underline="none">
            <FavoriteIcon />
          </Link>
          <Link href="#" color="inherit" underline="none">
            <ShoppingCartIcon />
          </Link>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default NavbarDark;
