import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Link as MuiLink } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link, useNavigate } from 'react-router-dom';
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

  const handleSignInClick = (event) => {
    event.preventDefault();
    navigate('/signin');
  };

  return (
    <AppBar position="fixed" className={sticky ? 'navbar-dark sticky' : 'navbar-dark'} elevation={0}>
      <Toolbar className="navbar-container">
        <Typography variant="h6" className="navbar-title">
          <MuiLink component={Link} to="/" color="inherit" underline="none">Erox</MuiLink>
        </Typography>
        <div className="navbar-links-icons">
        <div className="dropdown">
            <MuiLink component={Link} to="/shopping-listing?category=women" color="inherit" underline="none">Women</MuiLink>
            <div className="dropdown-content">
              {["Top Rated Shoes", "Bestsellers", "View all", "New in", "Sandals", "Heels", "Ballet Pumps", "Flat Sandals", "Sliders & Flip flops", "Boots", "Loafers"].map((item) => (
                <MuiLink component={Link} to={`/shopping-listing?category=${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} color="inherit" key={item}>
                  {item}
                </MuiLink>
              ))}
            </div>
          </div>
          <div className="dropdown">
            <MuiLink component={Link} to="/shopping-listing?category=men" color="inherit" underline="none">Men</MuiLink>
            <div className="dropdown-content">
              {["Formal Shoes", "Casual Shoes", "Sports Shoes", "Sandals", "Boots", "Slippers"].map((item) => (
                <MuiLink component={Link} to={`/shopping-listing?category=${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} color="inherit" key={item}>
                {item}
              </MuiLink>
              
              ))}
            </div>
          </div>
          <MuiLink component={Link} to="/" color="inherit" underline="none">About us</MuiLink>
          <MuiLink component={Link} to="/" color="inherit" underline="none">Sale</MuiLink>
          <MuiLink component={Link} to="/" color="inherit" underline="none">New & Trending</MuiLink>
          <Search className="search">
            <SearchIconWrapper className="search-icon">
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase className="styled-input-base" placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
          </Search>
          <MuiLink href="#" color="inherit" underline="none" onClick={handleSignInClick}>
            <PersonIcon />
          </MuiLink>
          <MuiLink component={Link} to="/" color="inherit" underline="none">
            <FavoriteIcon />
          </MuiLink>
          <MuiLink component={Link} to="/" color="inherit" underline="none">
            <ShoppingCartIcon />
          </MuiLink>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default NavbarDark;
