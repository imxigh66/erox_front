import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, List, ListItem, ListItemText, TextField, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { GetProductsToCard } from '../../../Api/cartApi';
import { getProduct } from '../../../Api/productApi'; 
import { addOrder } from '../../../Api/orderApi'; 
import OrderSuccess from './OrderSuccess'; 
import { useTranslation } from 'react-i18next'; // Подключаем i18next для переводов
import './checkout.css';

const countries = [
  { name: 'United States', cities: ['New York', 'Los Angeles', 'Chicago'] },
  { name: 'United Kingdom', cities: ['London', 'Manchester', 'Birmingham'] },
  { name: 'Moldova', districts: ['Chișinău', 'Bălți', 'Cahul', 'Orhei', 'Soroca', 'Leova', 'Comrat', 'Hîncești', 'Cimișlia', 'Glodeni', 'Ștefan-Vodă', 'Drochia'] },
];

const Checkout = () => {
  const { t } = useTranslation(); // Хук для использования переводов
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState({});
  const [country, setCountry] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [street, setStreet] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(0);
  const [shippingMethod, setShippingMethod] = useState(0);
  const [totalSum, setTotalSum] = useState(0);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); // Состояние для отображения ошибки

  useEffect(() => {
    const fetchCartItems = async () => {
        try {
            const response = await GetProductsToCard();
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

  useEffect(() => {
    const calculateTotalSum = () => {
      let sum = 0;
      cartItems.forEach(item => {
        const finalPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
        sum += finalPrice * item.quantity;
      });
      setTotalSum(sum);
    };

    if (cartItems.length > 0) {
      calculateTotalSum();
    }
  }, [cartItems]);

  const handleOrderSubmit = async () => {
 

    const fullAddress = ` ${country},${district},${city},${street}. ${additionalInfo}`;
    const orderData = {
        items: cartItems.map(item => {
            const sizeId = item.sizes && item.sizes.length > 0 ? item.sizes[0].sizeId : null;
            return {
                productId: item.productId,
                sizeId: sizeId, 
                quantity: item.quantity,
            };
        }),
        status: 1,
        sum: totalSum,
        paymentMethod: paymentMethod,
        shippingMethod: shippingMethod,
        address: fullAddress,
    };

    try {
        const response = await addOrder(orderData);
        setOrderSuccess(true); 
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Failed to create order.');
    }
  };

  const handleCountryChange = (e) => {
    const selectedCountry = e.target.value;
    setCountry(selectedCountry);
    setDistrict('');
    setCity('');

    // Устанавливаем логику по умолчанию для методов оплаты и доставки
    if (selectedCountry === 'Moldova' && district === 'Chișinău') {
      setPaymentMethod(0);
      setShippingMethod(0);
    } else if (selectedCountry === 'Moldova') {
      setPaymentMethod(0);
      setShippingMethod(0);
    } else {
      setPaymentMethod(1);
      setShippingMethod(0);
    }
  };

  const renderPaymentAndShippingOptions = () => {
    if (country === 'Moldova' && district === 'Chișinău') {
      return (
        <>
          <Typography variant="body2">{t('checkout.chișinăuPaymentInfo')}</Typography>
          <FormControl fullWidth margin="normal">
            <InputLabel id="shipping-method-label">{t('checkout.selectShippingMethod')}</InputLabel>
            <Select
              labelId="shipping-method-label"
              value={shippingMethod}
              onChange={(e) => setShippingMethod(e.target.value)}
            >
              <MenuItem value={0}>{t('checkout.courierDelivery')}</MenuItem>
              <MenuItem value={1}>{t('checkout.pickup')}</MenuItem>
            </Select>
          </FormControl>
        </>
      );
    } else if (country === 'Moldova') {
      return (
        <>
          <FormControl fullWidth margin="normal">
            <InputLabel id="payment-method-label">{t('checkout.selectPaymentMethod')}</InputLabel>
            <Select
              labelId="payment-method-label"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <MenuItem value={0}>{t('checkout.cash')}</MenuItem>
              <MenuItem value={1}>{t('checkout.card')}</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <InputLabel id="shipping-method-label">{t('checkout.selectShippingMethod')}</InputLabel>
            <Select
              labelId="shipping-method-label"
              value={shippingMethod}
              onChange={(e) => setShippingMethod(e.target.value)}
            >
              <MenuItem value={0}>{t('checkout.novaPosta')}</MenuItem>
            </Select>
          </FormControl>
        </>
      );
    } else {
      return (
        <>
          <Typography variant="body2">{t('checkout.internationalShippingInfo')}</Typography>
          <FormControl fullWidth margin="normal">
            <InputLabel id="payment-method-label">{t('checkout.selectPaymentMethod')}</InputLabel>
            <Select
              labelId="payment-method-label"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <MenuItem value={1}>{t('checkout.card')}</MenuItem>
              <MenuItem value={0}>{t('checkout.cash')}</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <InputLabel id="shipping-method-label">{t('checkout.selectShippingMethod')}</InputLabel>
            <Select
              labelId="shipping-method-label"
              value={shippingMethod}
              onChange={(e) => setShippingMethod(e.target.value)}
            >
              <MenuItem value={0}>{t('checkout.courierDelivery')}</MenuItem>
            </Select>
          </FormControl>
        </>
      );
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (orderSuccess) {
    return <OrderSuccess />;
  }

  return (
    <Container className="checkout-container">
      <Typography variant="h4" component="h1" className="checkout-header">
        {t('checkout.title')}
      </Typography>

      <div className="checkout-section">
        <Typography variant="h6">{t('checkout.deliveryAddress')}</Typography>

        <FormControl fullWidth margin="normal" required>
          <InputLabel id="country-label">{t('checkout.country')}</InputLabel>
          <Select
            labelId="country-label"
            value={country}
            onChange={handleCountryChange}
            error={!country}
          >
            {countries.map((country, index) => (
              <MenuItem key={index} value={country.name}>
                {country.name}
              </MenuItem>
            ))}
          </Select>
          {!country && <Typography color="error">{t('checkout.mandatoryField')}</Typography>}
        </FormControl>

        {country === 'Moldova' && (
          <FormControl fullWidth margin="normal" required>
            <InputLabel id="district-label">{t('checkout.district')}</InputLabel>
            <Select
              labelId="district-label"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              {countries
                .find((c) => c.name === country)
                ?.districts.map((district, index) => (
                  <MenuItem key={index} value={district}>
                    {district}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        )}

        {country !== 'Moldova' && (
          <FormControl fullWidth margin="normal" required>
            <InputLabel id="city-label">{t('checkout.city')}</InputLabel>
            <Select
              labelId="city-label"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              error={!city}
            >
              {countries
                .find((c) => c.name === country)
                ?.cities.map((city, index) => (
                  <MenuItem key={index} value={city}>
                    {city}
                  </MenuItem>
                ))}
            </Select>
            {!city && <Typography color="error">{t('checkout.mandatoryField')}</Typography>}
          </FormControl>
        )}

        <TextField
          fullWidth
          label={t('checkout.street')}
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          margin="normal"
          error={!street}
        />
        {!street && <Typography color="error">{t('checkout.mandatoryField')}</Typography>}

        <TextField
          fullWidth
          label={t('checkout.additionalInfo')}
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          margin="normal"
        />
      </div>

      {errorMessage && <Typography color="error">{errorMessage}</Typography>}

      <div className="checkout-section">
        <Typography variant="h6">{t('checkout.paymentAndShipping')}</Typography>
        {renderPaymentAndShippingOptions()}
      </div>

      <div className="checkout-section">
        <Typography variant="h6">{t('checkout.yourOrder')}</Typography>
        <List>
          {cartItems.map((item, index) => {
            const product = products[item.productId];
            const productName = item.names && item.names.length > 0 ? item.names[0].title : t('checkout.unknownProduct');
            const sizeText = item.sizes && item.sizes.length > 0 ? item.sizes[0].size : 'N/A';
            const imageUrl = item.images && item.images.length > 0 ? `https://api.eroxshoes.com/${item.images[0]}` : 'path/to/default-image.jpg';
            const finalPrice = item.discountPrice > 0 ? item.discountPrice : item.price;
            const hasDiscount = item.discountPrice > 0;
            return (
              <ListItem key={index}>
                {product && (
                  <img src={imageUrl} style={{ width: '80px', marginRight: '20px' }} alt={productName} />
                )}
                <ListItemText
                  primary={` ${product ? productName : item.productId}`}
                  secondary={
                    <>
                      {t('checkout.size')}: {sizeText}, {t('checkout.quantity')}: {item.quantity}, {t('checkout.price')}: {finalPrice} MDL
                      {hasDiscount && (
                        <Typography component="span" variant="body2" color="textSecondary" sx={{ textDecoration: 'line-through' }}>
                          {t('checkout.originalPrice')}: {item.price} MDL
                        </Typography>
                      )}
                      , {t('checkout.articul')}: {item.code}
                    </>
                  }
                />
              </ListItem>
            );
          })}
        </List>

        <div className="checkout-total">
          <Typography variant="h6">{t('checkout.totalToPay')}: {totalSum} MDL</Typography>
        </div>
      </div>

      <div className="checkout-button">
        <Button variant="contained" color="primary" onClick={handleOrderSubmit}>
          {t('checkout.buyNow')}
        </Button>
      </div>
    </Container>
  );
};

export default Checkout;
