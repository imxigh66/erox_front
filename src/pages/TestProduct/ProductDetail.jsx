import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Select, MenuItem, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { getProductbyFilter } from '../../../Api/productApi';
import { getCurrentUser } from '../../../Api/authApi';
import { addProductToWishlist } from '../../../Api/wishlistApi';
import { addProductToCard } from '../../../Api/cartApi';
import Reviews from '../TestProduct/Reviews/Reviews';
import './ProductDetail.css';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userId, setUserId] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
    
    
    const handleNextImage = () => {
        if (product && product.images) {
            setCurrentImageIndex((prevIndex) => 
                (prevIndex + 1) % product.images.length
            );
        }
    };

    const handlePrevImage = () => {
        if (product && product.images) {
            setCurrentImageIndex((prevIndex) => 
                (prevIndex - 1 + product.images.length) % product.images.length
            );
        }
    };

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
        <Container className="product-details-container">
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <div className="product-image-container">
                        <IconButton onClick={handlePrevImage} className="arrow-button">
                            <ArrowBackIosIcon style={{ color: 'black' }}/>
                        </IconButton>
                        <img 
                            src={`http://172.20.10.2:999/${product.images[currentImageIndex]}`}
                            alt={product.names && product.names.length > 0 
                                ? `${product.names[0].title} - ${currentImageIndex + 1}` 
                                : `Product Image ${currentImageIndex + 1}`} 
                            className="product-image main-image" 
                        />
                        <IconButton onClick={handleNextImage} className="arrow-button">
                            <ArrowForwardIosIcon style={{ color: 'black' }}/>
                        </IconButton>
                    </div>
                </Grid>
                <Grid item xs={12} md={6}>
                    <div className="product-info">
                        <Typography variant="h4" component="h1">
                            {product.names && product.names.length > 0 ? product.names[0].title : 'Название не указано'}
                        </Typography>
                        <Typography variant="h6" component="p" className="product-price">
                            {product.price ? `${product.price} L` : 'Цена не указана'}
                        </Typography>
                        <div className="product-color">
                            <Typography variant="body1">Colour: {product.color || 'Not specified'}</Typography>
                        </div>
                        <div className="product-category">
                            <Typography variant="body1">
                                Category: {product.category && product.category.names && product.category.names.length > 0 ? product.category.names[0].title : 'Not specified'}
                            </Typography>
                        </div>
                        <div className="product-season">
                            <Typography variant="body1">Season: {product.season || 'Not specified'}</Typography>
                        </div>
                        <div className="product-code">
                            <Typography variant="body1">Code: {product.code || 'Not specified'}</Typography>
                        </div>
                        <div className="product-discount-price">
                            <Typography variant="body1">Discount Price: {product.discountPrice || 'Not specified'}</Typography>
                        </div>
                        <div className="product-description">
                            <Typography variant="body1">
                                Description: {product.descriptions && product.descriptions.length > 0 ? product.descriptions[0].title : 'No description available'}
                            </Typography>
                        </div>
                        <div className="product-size">
                            <Typography variant="body1" component="label" htmlFor="size-select">
                                Size
                            </Typography>
                            <Select
                                id="size-select"
                                value={selectedSize}
                                onChange={(e) => setSelectedSize(e.target.value)}
                            >
                                <MenuItem value=""><em>Please select</em></MenuItem>
                                {product.sizes && product.sizes.map((size, index) => (
                                    <MenuItem key={index} value={size.sizeId}>{size.size}</MenuItem>
                                ))}
                            </Select>
                        </div>
                        <div className="product-quantity">
                            <Typography variant="body1" component="label" htmlFor="quantity-select">
                                Quantity
                            </Typography>
                            <Select
                                id="quantity-select"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                            >
                                {[1, 2, 3, 4, 5].map(qty => (
                                    <MenuItem key={qty} value={qty}>{qty}</MenuItem>
                                ))}
                            </Select>
                        </div>
                        <Box mt={2}>
                            <IconButton className="add-to-cart" aria-label="add to favorites" onClick={handleAddToCart}>
                                <AddShoppingCartIcon fontSize="large" style={{ color: 'black' }}/>
                            </IconButton>
                            <IconButton className="wishlist-button" aria-label="add to favorites" onClick={handleAddToWishlist}>
    <FavoriteIcon fontSize="large" style={{ color: 'black' }} />
</IconButton>

                        </Box>
                        <div className="product-care">
                            <Typography variant="h6" component="h2">Look After Me</Typography>
                            <Typography variant="body1">Machine wash according to instructions on care label.</Typography>
                        </div>
                        <div className="product-about">
                            <Typography variant="h6" component="h2">About Me</Typography>
                            <Typography variant="body1">{product.material || 'Material information not available.'}</Typography>
                        </div>
                        <Box mt={5}>
                            <Reviews productId={id} />
                        </Box>
                    </div>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ProductDetails;
