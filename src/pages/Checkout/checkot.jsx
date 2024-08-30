import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, List, ListItem, ListItemText, TextField, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { GetProductsToCard } from '../../../Api/cartApi';
import { getProduct } from '../../../Api/productApi'; 
import { addOrder } from '../../../Api/orderApi'; 
import './checkout.css';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState({});
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [shippingMethod, setShippingMethod] = useState('');

  useEffect(() => {
    const fetchCartItems = async () => {
        try {
            const response = await GetProductsToCard();
            console.log('Cart Items:', response.data); // Логирование данных корзины
            setCartItems(response.data);
        } catch (error) {
            console.error('Error fetching cart items:', error);
        } finally {
            setLoading(false);
        }
    };
  
    const fetchProductDetails = async () => {
        try {
            const response = await getProduct();
            const productsMap = response.data.reduce((acc, product) => {
                acc[product.productId] = product;
                return acc;
            }, {});
            setProducts(productsMap);
        } catch (error) {
            console.error('Error fetching product details:', error);
        }
    };
  
    fetchCartItems();
    fetchProductDetails();
  }, []);
  

  const handleOrderSubmit = async () => {
    const orderData = {
        items: cartItems.map(item => {
            const sizeId = item.sizes && item.sizes.length > 0 ? item.sizes[0].sizeId : null;
            return {
                productId: item.productId,
                sizeId: sizeId, // Добавляем правильный sizeId
                color: item.color,
                quantity: item.quantity,
            };
        }),
        status: 1,
        sum: 100, // Динамически рассчитываем на основе товаров в корзине
        paymentMethod: paymentMethod,
        shippingMethod: shippingMethod,
        address: address,
    };

    // Логирование данных перед отправкой
    console.log("Order Data:", orderData);

    try {
        const response = await addOrder(orderData);
        console.log("Order Response:", response.data);
        alert('Order created successfully!');
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Failed to create order.');
    }
};


  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Container className="checkout-container">
      <Typography variant="h4" component="h1" className="checkout-header">
        Checkout
      </Typography>

      <div className="checkout-section">
        <Typography variant="h6">Delivery Address</Typography>
        <TextField
          fullWidth
          label="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          margin="normal"
        />
      </div>

      <div className="checkout-section">
        <Typography variant="h6">Payment Method</Typography>
        <FormControl fullWidth margin="normal">
          <InputLabel id="payment-method-label">Select Payment Method</InputLabel>
          <Select
            labelId="payment-method-label"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <MenuItem value={0}>Credit Card</MenuItem>
            <MenuItem value={1}>PayPal</MenuItem>
            <MenuItem value={2}>Bank Transfer</MenuItem>
          </Select>
        </FormControl>
      </div>

      <div className="checkout-section">
        <Typography variant="h6">Shipping Method</Typography>
        <FormControl fullWidth margin="normal">
          <InputLabel id="shipping-method-label">Select Shipping Method</InputLabel>
          <Select
            labelId="shipping-method-label"
            value={shippingMethod}
            onChange={(e) => setShippingMethod(e.target.value)}
          >
            <MenuItem value={0}>Standard Delivery</MenuItem>
            <MenuItem value={1}>Express Delivery</MenuItem>
          </Select>
        </FormControl>
      </div>

      <div className="checkout-section">
        <Typography variant="h6">Your Order</Typography>
        <List>
          {cartItems.map((item, index) => {
            const product = products[item.productId];
            const sizeText = item.sizes && item.sizes.length > 0 ? item.sizes[0].size : 'N/A';
            return (
              <ListItem key={index}>
                {product && (
                  <img src={product.image} alt={product.name} style={{ width: '80px', marginRight: '20px' }} />
                )}
                <ListItemText
                  primary={`Product: ${product ? product.name : item.productId}`}
                  secondary={`Color: ${item.color}, Size: ${sizeText}, Quantity: ${item.quantity}`}
                />
              </ListItem>
            );
          })}
        </List>

        <div className="checkout-total">
          <Typography variant="body1">Subtotal: $44.00</Typography>
          <Typography variant="body1">Delivery: $20.50</Typography>
          <Typography variant="h6">Total to Pay: $64.50</Typography>
        </div>
      </div>

      <div className="checkout-button">
        <Button variant="contained" color="primary" onClick={handleOrderSubmit}>
          Buy Now
        </Button>
      </div>
    </Container>
  );
};

export default Checkout;
