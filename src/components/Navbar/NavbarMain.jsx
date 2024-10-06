import React, { useState, useEffect, useRef } from 'react';
import { AppBar, Toolbar, Typography, Link as MuiLink, Menu, MenuItem, IconButton, Box, List, ListItem, ListItemAvatar, Avatar, ListItemText } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LanguageIcon from '@mui/icons-material/Language';
import CloseIcon from '@mui/icons-material/Close';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Flag from 'react-world-flags';
import { getCurrentUser } from '../../../Api/authApi';
import { useTranslation } from 'react-i18next';
import './Navbar.css';
import { getProductbyFilter } from '../../../Api/productApi';

const Search = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  borderRadius: theme.shape.borderRadius,
  padding: '0 10px',
  width: 'auto',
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
    width: '25ch',
  },
}));

const NavbarMain = ({ onCartClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const searchResultsRef = useRef(null);

  const languageMapping = {
    en: 2,
    it: 3,
    ru: 1,
    ro: 0,
  };

  const languages = [
    { code: 'en', name: 'English', flag: 'GB' },
    { code: 'it', name: 'Italian', flag: 'IT' },
    { code: 'ru', name: 'Russian', flag: 'RU' },
    { code: 'ro', name: 'Romanian', flag: 'RO' },
  ];

  const seasonsMapping = {
    spring: ['spring', 'весна', 'primăvară', 'primavera'],
    summer: ['summer', 'лето', 'vară', 'estate'],
    autumn: ['autumn', 'осень', 'toamnă', 'autunno'],
    winter: ['winter', 'зима', 'iarna', 'inverno'],
  };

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchResultsRef.current && !searchResultsRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchResultsRef]);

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
    i18n.changeLanguage(languageCode);
    setAnchorEl(null);
  };

  const determineSearchType = (query) => {
    if (/^\d+$/.test(query)) {
      return 'code';
    }

    for (let [seasonKey, seasonNames] of Object.entries(seasonsMapping)) {
      if (seasonNames.includes(query.toLowerCase())) {
        return 'season';
      }
    }

    return 'categoryName';
  };

  const handleSearch = async (query) => {
    if (!query) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const searchType = determineSearchType(query);
    let queryParams = '';

    switch (searchType) {
      case 'code':
        queryParams = `?code=${query}`;
        break;
      case 'season':
        queryParams = `?season=${query}`;
        break;
      default:
        queryParams = `?categoryName=${query}`;
    }
    try {
      const response = await getProductbyFilter(queryParams);
      setSearchResults(response.data);
      setShowResults(true);
    } catch (error) {
      console.error('Error searching products:', error);
    }
  };

  const handleInputChange = (event) => {
    const query = event.target.value;
    setSearchQuery(query);
    handleSearch(query);
  };

  const handleProductClick = (productId) => {
    if (!productId) return;
    navigate(`/product/${productId}`);
    setShowResults(false);
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setSearchQuery('');
  };

  const currentLanguageCode = languageMapping[i18n.language];

  return (
    <AppBar position="fixed" className="navbar-dark" elevation={0} style={{ zIndex: 1000 }}>
      <Toolbar className="navbar-container">
        <div className="left-section">
          <LanguageIcon className="language-icon" onClick={handleLanguageClick} />
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleLanguageClose}>
            {languages.map((language) => (
              <MenuItem key={language.code} onClick={() => handleLanguageChange(language.code)}>
                <Flag code={language.flag} height="16" /> {language.name}
              </MenuItem>
            ))}
          </Menu>

          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder={t('search')}
              inputProps={{ 'aria-label': 'search' }}
              value={searchQuery}
              onChange={handleInputChange}
            />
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
            marginRight: '220px',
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

      {showResults && (
        <Box
          ref={searchResultsRef}
          sx={{
            position: 'absolute',
            top: '60px',
            left: '10%',
            right: '10%',
            maxHeight: '300px',
            marginTop: '10px',
            overflowY: 'auto',
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            zIndex: 1000,
            padding: '10px',
          }}
        >
          <IconButton
            size="small"
            onClick={handleCloseResults}
            sx={{ position: 'absolute', top: '5px', right: '5px' }}
          >
            <CloseIcon />
          </IconButton>

          {searchResults.length > 0 ? (
            <List>
              {searchResults.map((product, index) => {
                const productName = product.names.find(name => name.languageCode === currentLanguageCode)?.title || 'No name available';

                return (
                  <ListItem key={index} alignItems="flex-start" button onClick={() => handleProductClick(product.productId)}>
                    <ListItemAvatar>
                      <Avatar src={`http://localhost:999/${product.images[0]}`} alt={productName} sx={{ width: 60, height: 60 }} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="h6" sx={{ color: 'black' }}>
                          {productName}
                        </Typography>
                      }
                      secondary={
                        <>
                          {product.discountPrice ? (
                            <>
                              <Typography variant="body1" color="primary">
                                {product.discountPrice} {product.currency || 'lei'}
                              </Typography>
                              <Typography variant="body2" color="textSecondary" sx={{ textDecoration: 'line-through' }}>
                                {product.price} {product.currency || 'lei'}
                              </Typography>
                            </>
                          ) : (
                            <Typography variant="body1" color="primary">
                              {product.price} {product.currency || 'lei'}
                            </Typography>
                          )}
                        </>
                      }
                    />
                  </ListItem>
                );
              })}
            </List>
          ) : (
            <Typography variant="body1" sx={{ textAlign: 'center', color: 'black', marginTop: '10px' }}>
              По запросу "{searchQuery}" продуктов нет.
            </Typography>
          )}
        </Box>
      )}
    </AppBar>
  );
};

export default NavbarMain;
