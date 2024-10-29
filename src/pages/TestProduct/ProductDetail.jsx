import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box, IconButton, Button, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useParams } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddIcon from '@mui/icons-material/Add'; // Иконка плюс
import RemoveIcon from '@mui/icons-material/Remove'; // Иконка минус
import { getProductbyFilter } from '../../../Api/productApi';
import { getCurrentUser } from '../../../Api/authApi';
import { addProductToWishlist } from '../../../Api/wishlistApi';
import { addProductToCard } from '../../../Api/cartApi';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CloseIcon from '@mui/icons-material/Close'; // Иконка крестика
import SearchIcon from '@mui/icons-material/Search'; // Иконка лупы
import { useTranslation } from 'react-i18next'; 

import Reviews from '../TestProduct/Reviews/Reviews';
import './ProductDetail.css';

const ProductDetails = () => {
    const { id } = useParams();
     const { i18n } = useTranslation();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userId, setUserId] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [transformOrigin, setTransformOrigin] = useState("center");
    const [isZoomed, setIsZoomed] = useState(false); 
    const [expanded, setExpanded] = useState(false);

    const languageMapping = {
        en: 2,
        it: 3,
        ru: 1,
        ro: 0,
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getCurrentUser();
                setUserId(response.data.userProfileId);
            } catch (error) {
                console.error('Error fetching user:', error);
            }
        };

        const fetchProduct = async () => {
            try {
                const response = await getProductbyFilter(`?id=${id}`);
                if (response.data && response.data.length > 0) {
                    setProduct(response.data[0]);
                } else {
                    setError('Product not found');
                }
            } catch (error) {
                console.error('Error fetching product:', error);
                setError('Error fetching product details');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
        fetchProduct();
    }, [id]);

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.target.getBoundingClientRect();
        const x = ((e.pageX - left) / width) * 100;
        const y = ((e.pageY - top) / height) * 100;
        setTransformOrigin(`${x}% ${y}%`);
    };

    const handleAccordionToggle = () => {
        setExpanded(!expanded); // Переключаем состояние аккордеона
    };
    const handleAddToWishlist = async () => {
        if (userId && product) {
            const productData = {
                userId: userId,
                productId: product.productId,
                quantity: 1,
            };
    
            try {
                await addProductToWishlist(productData);
                alert('Product added to wishlist!');
            } catch (error) {
                console.error('Error adding product to wishlist:', error);
                alert('Failed to add product to wishlist.');
            }
        } else {
            console.error('User ID or product data is missing.');
            alert('User is not logged in or product data is missing.');
        }
    };

    
    const handleAddToCart = async () => {
        if (userId && product) {
            const productData = {
                userId: userId,
                productId: product.productId,
                quantity: quantity,
                productSizeId: selectedSize || null
            };
    
            try {
                await addProductToCard(productData);
                alert('Product added to cart!');
            } catch (error) {
                console.error('Error adding product to cart:', error);
                if (error.response) {
                    console.error('Response data:', error.response.data);
                }
                alert('Failed to add product to cart.');
            }
        } else {
            console.error('User ID or product data is missing.');
            alert('User is not logged in or product data is missing.');
        }
    };

    const handleQuantityChange = (type) => {
        if (type === 'increase') {
            setQuantity(prev => prev + 1);
        } else if (type === 'decrease' && quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const handleThumbnailClick = (index) => {
        setCurrentImageIndex(index);
    };
    const toggleZoom = () => {
        setIsZoomed(!isZoomed); // Переключаем состояние увеличения
    };
    const currentLanguageCode = languageMapping[i18n.language];
    const productName = product?.names?.find(name => name.languageCode === currentLanguageCode)?.title || 'Название не указано';
    const productDescription = product?.descriptions?.find(description => description.languageCode === currentLanguageCode)?.title || 'Описание не указано';
    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <Box className="product-details-container">
            <Grid container>
                <Grid item xs={12} md={2}>
                    <div className="thumbnail-container">
                        {product.images.map((image, index) => (
                            <img 
                                key={index} 
                                src={`http://51.222.86.61/${image}`}
                                alt={`Thumbnail ${index + 1}`}
                                className={`thumbnail ${currentImageIndex === index ? 'active' : ''}`}
                                onClick={() => handleThumbnailClick(index)}
                            />
                        ))}
                    </div>
                </Grid>
                <Grid item xs={12} md={6}>
                    <div className="product-image-container" onMouseMove={handleMouseMove} onClick={toggleZoom}>
                        <img 
                            src={`https://api.eroxshoes.com/${product.images[currentImageIndex]}`}
                            alt={product.names && product.names.length > 0 
                                ? `${product.names[0].title} - ${currentImageIndex + 1}` 
                                : `Product Image ${currentImageIndex + 1}`} 
                            className={`product-image main-image ${isZoomed ? 'zoomed' : ''}`} 
                            style={{ transformOrigin }}
                        />
                        <IconButton className="zoom-button" onClick={toggleZoom}>
                            {isZoomed ? <CloseIcon fontSize="large" /> : <SearchIcon fontSize="large" />}
                        </IconButton>
                    </div>
                </Grid>
                <Grid item xs={12} md={4}>
                    <div className="product-info">
                    <Typography variant="h4" component="h1">
                            {productName}
                        </Typography>
                        {product.discountPrice && product.discountPrice > 0 ? (
                            <>
                                <Typography variant="body1" className="old-price">
                                    Pret vechi: <span>{product.price} MDL</span>
                                </Typography>
                                <Typography variant="h6" component="p" className="product-price discount">
                                    Pret: {product.discountPrice} MDL
                                </Typography>
                            </>
                        ) : (
                            <Typography variant="h6" component="p" className="product-price">
                                Pret: {product.price} MDL
                            </Typography>
                        )}
                       
                        <div className="product-category">
                            <Typography variant="body1">
                                Category: {product.category && product.category.names && product.category.names.length > 0 ? product.category.names[0].title : 'Not specified'}
                            </Typography>
                        </div>
                        <div className="product-season">
                            <Typography variant="body1">Season: {product.season || 'Not specified'}</Typography>
                        </div>
                       
                        
                       
                        <div className="product-size">
                            <Typography variant="body1" component="label">
                                Mărime *
                            </Typography>
                            <Box className="size-container">
                                {product.sizes && product.sizes.map((size, index) => (
                                    <Button
                                        key={index}
                                        className={`size-button ${selectedSize === size.sizeId ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(size.sizeId)}
                                    >
                                        {size.size}
                                    </Button>
                                ))}
                            </Box>
                        </div>
                        <div className="product-quantity">
                            <Typography variant="body1" component="label">
                                Quantity
                            </Typography>
                            <Box className="quantity-selector">
                                <IconButton
                                    onClick={() => handleQuantityChange('decrease')}
                                    className="quantity-btn"
                                >
                                    -
                                </IconButton>
                                <Typography className="quantity-value">{quantity}</Typography>
                                <IconButton
                                    onClick={() => handleQuantityChange('increase')}
                                    className="quantity-btn"
                                >
                                    +
                                </IconButton>
                            </Box>
                        </div>
                        <Box mt={2}>
                        <IconButton className="add-to-cart" aria-label="add to favorites" onClick={handleAddToCart}>
    <AddShoppingCartIcon fontSize="large" style={{ color: 'black' }}/>
</IconButton>

<IconButton className="wishlist-button" aria-label="add to favorites" onClick={handleAddToWishlist}>
    <FavoriteIcon fontSize="large" style={{ color: 'black' }} />
</IconButton>

                        </Box>
                        <Accordion expanded={expanded} onChange={handleAccordionToggle}>
                            <AccordionSummary expandIcon={expanded ? <RemoveIcon style={{ color: 'black' }}/> : <AddIcon style={{ color: 'black' }}/>}>
                                <Typography>Product Details</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                            <Typography variant="body2">
                                    {productDescription}
                                </Typography>
                                <Typography variant="body2">
                                    Articul: {product.code || 'Not specified'}
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                        <Box mt={5}>
                            <Reviews productId={id} />
                        </Box>
                    </div>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProductDetails;
