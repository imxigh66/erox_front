import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Select, MenuItem, Button, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { getProductbyFilter } from '../../../Api/productApi';
import { getCurrentUser } from '../../../Api/authApi'; // Импортируем функции API
import { addProductToWishlist } from '../../../Api/wishlistApi';
import { addProductToCard } from '../../../Api/cartApi';
import Reviews from '../TestProduct/Reviews/Reviews';
import './ProductDetail.css';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userId, setUserId] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        // Получаем текущего пользователя
        const fetchUser = async () => {
            try {
                const response = await getCurrentUser();
                setUserId(response.data.userProfileId); // Сохраняем ID пользователя
            } catch (error) {
                console.error('Error fetching user:', error);
            }
        };

        // Получаем данные продукта
        const fetchProduct = async () => {
            try {
                const response = await getProductbyFilter(`?id=${id}`);
                if (response.data && response.data.length > 0) {
                    setProduct(response.data[0]); // Ожидаем, что API вернет массив продуктов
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
                quantity: 1, // Можно сделать опциональным или выбрать пользователем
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
                quantity: quantity, // Используем количество, выбранное пользователем
                color: product.color, // если нужно отправить цвет
                productSizeId: selectedSize || null // Используем выбранный размер
            };
    
            // Логи для отладки
            console.log('User ID:', userId);
            console.log('Product ID:', product.productId);
            console.log('Product Data:', productData);
    
            try {
                await addProductToCard(productData);
                alert('Product added to cart!');
            } catch (error) {
                console.error('Error adding product to cart:', error);
                console.log('Server response:', error.response?.data); // Логирование ответа сервера
                alert('Failed to add product to cart.');
            }
        } else {
            console.error('User ID or product data is missing.');
            alert('User is not logged in or product data is missing.');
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
                    <div className="product-images">
                        <img src={product.image} alt={product.name} className="main-image" />
                    </div>
                </Grid>
                <Grid item xs={12} md={6}>
                    <div className="product-info">
                        <Typography variant="h4" component="h1" style={{ color: 'black' }}>{product.name}</Typography>
                        <Typography variant="h6" component="p" className="product-price" style={{ color: 'black' }}>
                            {product.price ? `${product.price} ₽` : 'Цена не указана'}
                        </Typography>
                        <div className="product-color">
                            <Typography variant="body1" style={{ color: 'black' }}>Colour: {product.color || 'Not specified'}</Typography>
                        </div>
                        <div className="product-category">
                            <Typography variant="body1" style={{ color: 'black' }}>Category: {product.category || 'Not specified'}</Typography>
                        </div>
                        <div className="product-season">
                            <Typography variant="body1" style={{ color: 'black' }}>Season: {product.season || 'Not specified'}</Typography>
                        </div>
                        <div className="product-code">
                            <Typography variant="body1" style={{ color: 'black' }}>Code: {product.code || 'Not specified'}</Typography>
                        </div>
                        <div className="product-discount-price">
                            <Typography variant="body1" style={{ color: 'black' }}>Discount Price: {product.discountPrice || 'Not specified'}</Typography>
                        </div>
                        <div className="product-description">
                            <Typography variant="body1" style={{ color: 'black' }}>Description: {product.description || 'No description available'}</Typography>
                        </div>
                        <div className="product-size">
                        <Typography variant="body1" component="label" htmlFor="size-select" style={{ color: 'black' }}>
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
                            <Typography variant="body1" component="label" htmlFor="quantity-select" style={{ color: 'black' }}>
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
                            <Button
                                variant="contained"
                                color="primary"
                                className="add-to-cart"
                                onClick={handleAddToCart}
                            >
                                Add to Bag
                            </Button>
                            <IconButton className="wishlist-button" aria-label="add to favorites"
                            onClick={handleAddToWishlist}>
                                <FavoriteIcon fontSize="large" />
                            </IconButton>
                        </Box>
                        <div className="product-care">
                            <Typography variant="h6" component="h2" style={{ color: 'black' }}>Look After Me</Typography>
                            <Typography variant="body1" style={{ color: 'black' }}>Machine wash according to instructions on care label.</Typography>
                        </div>
                        <div className="product-about">
                            <Typography variant="h6" component="h2" style={{ color: 'black' }}>About Me</Typography>
                            <Typography variant="body1" style={{ color: 'black' }}>{product.material || 'Material information not available.'}</Typography>
                        </div>
                        <Box mt={5}>
                            <Reviews productId={id} /> {/* Используем компонент отзывов */}
                        </Box>
                    </div>
                </Grid>
            </Grid>
        </Container>
    );
};

export default ProductDetails;
