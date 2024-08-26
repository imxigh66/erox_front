import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
} from '@mui/material';
import { styled } from '@mui/system';
import { addProduct } from '../../../../../Api/productApi'; // Импортируем функцию для добавления продукта

const FormBox = styled(Box)({
  padding: '24px',
  width: '400px',
  maxWidth: '100%',
});

const InputField = styled(TextField)({
  marginBottom: '16px',
});

const ActionsBox = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '24px',
});

const AddProductDrawer = ({ open, onClose }) => {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    color: '',
    image: '',
    season: '',
    code: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const productData = {
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        discountPrice: parseFloat(product.discountPrice),
        category: product.category,
        color: product.color,
        image: product.image,
        season: product.season,
        code: product.code,
      };
      
      await addProduct(productData); // Отправка данных на сервер
      onClose();
    } catch (error) {
      setError('Failed to add product');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <FormBox>
        <Typography variant="h6" gutterBottom>
          Add Product
        </Typography>
        <form>
          <InputField
            label="Enter Product Name*"
            name="name"
            variant="outlined"
            fullWidth
            value={product.name}
            onChange={handleChange}
          />
          <InputField
            label="Enter Product Description"
            name="description"
            variant="outlined"
            fullWidth
            multiline
            rows={2}
            value={product.description}
            onChange={handleChange}
          />
          <InputField
            label="Price*"
            name="price"
            variant="outlined"
            fullWidth
            value={product.price}
            onChange={handleChange}
          />
          <InputField
            label="Discount Price"
            name="discountPrice"
            variant="outlined"
            fullWidth
            value={product.discountPrice}
            onChange={handleChange}
          />
          <InputField
            label="Category*"
            name="category"
            variant="outlined"
            fullWidth
            value={product.category}
            onChange={handleChange}
          />
          <InputField
            label="Color*"
            name="color"
            variant="outlined"
            fullWidth
            value={product.color}
            onChange={handleChange}
          />
          <InputField
            label="Image URL*"
            name="image"
            variant="outlined"
            fullWidth
            value={product.image}
            onChange={handleChange}
          />
          <InputField
            label="Season"
            name="season"
            variant="outlined"
            fullWidth
            value={product.season}
            onChange={handleChange}
          />
          <InputField
            label="Code*"
            name="code"
            variant="outlined"
            fullWidth
            value={product.code}
            onChange={handleChange}
          />
          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
          <ActionsBox>
            <Button variant="contained" color="primary" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Adding...' : 'Create'}
            </Button>
            <Button variant="outlined" color="secondary" onClick={onClose}>
              Close
            </Button>
          </ActionsBox>
        </form>
      </FormBox>
    </Drawer>
  );
};

export default AddProductDrawer;
