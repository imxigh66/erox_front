import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Select, MenuItem, Button, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import initialProducts from './Data/productData/productData.jsx'; 
import './ProductDetail.css';

const ProductDetails = () => {
    const { id } = useParams();
    const productId = parseInt(id);
    const product = initialProducts.find(p => p.id === productId);

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <Container className="product-details-container">
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <div className="product-images">
                        <img src={product.image} alt={product.name} className="main-image" />
                    </div>
                </Grid>
                <Grid item xs={12} md={6}>
                    <div className="product-info">
                        <Typography variant="h4" component="h1">{product.name}</Typography>
                        <Typography variant="h6" component="p" className="product-price">{product.price}</Typography>
                        <div className="product-rating">
                            <Typography variant="body1">Rating: 4.7 (952 reviews)</Typography>
                        </div>
                        <div className="product-color">
                            <Typography variant="body1">Colour: WHITE</Typography>
                        </div>
                        <div className="product-size">
                            <Typography variant="body1" component="label" htmlFor="size-select">Size: </Typography>
                            <Select id="size-select" defaultValue="">
                                <MenuItem value=""><em>Please select</em></MenuItem>
                                <MenuItem value="6">6</MenuItem>
                                <MenuItem value="7">7</MenuItem>
                                <MenuItem value="8">8</MenuItem>
                                <MenuItem value="9">9</MenuItem>
                                <MenuItem value="10">10</MenuItem>
                            </Select>
                        </div>
                        <Box mt={2}>
                            <Button variant="contained" color="primary" className="add-to-cart">Add to Bag</Button>
                            <IconButton className="wishlist-button" aria-label="add to favorites">
                                <FavoriteIcon fontSize="large" />
                            </IconButton>
                        </Box>
                        <div className="product-details">
                            <Typography variant="h6" component="h2">Product Details</Typography>
                            <Typography variant="body1">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</Typography>
                        </div>
                        <div className="product-care">
                            <Typography variant="h6" component="h2">Look After Me</Typography>
                            <Typography variant="body1">Machine wash according to instructions on care label.</Typography>
                        </div>
                        <div className="product-about">
                            <Typography variant="h6" component="h2">About Me</Typography>
                            <Typography variant="body1">Main: 100% Real Leather.</Typography>
                        </div>
                    </div>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ProductDetails;
