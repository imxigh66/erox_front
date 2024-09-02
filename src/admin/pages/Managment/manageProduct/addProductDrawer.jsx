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
    names: [{ title: '', languageCode: 0 }, { title: '', languageCode: 1 }, { title: '', languageCode: 2 }, { title: '', languageCode: 3 }],
    descriptions: [{ title: '', languageCode: 0 }, { title: '', languageCode: 1 }, { title: '', languageCode: 2 }, { title: '', languageCode: 3 }],
    price: '',
    discountPrice: '',
    category: '',
    season: '',
    code: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e, index, field) => {
    const updatedField = [...product[field]];
    updatedField[index].title = e.target.value;
    setProduct({
      ...product,
      [field]: updatedField,
    });
  };

  const handleFieldChange = (e) => {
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
        names: product.names,
        descriptions: product.descriptions,
        price: parseFloat(product.price),
        discountPrice: parseFloat(product.discountPrice),
        categoryId: product.category,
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
          <Typography variant="subtitle1" gutterBottom>
            Product Names
          </Typography>
          {product.names.map((name, index) => (
            <InputField
              key={index}
              label={`Name (Language ${name.languageCode})`}
              variant="outlined"
              fullWidth
              value={name.title}
              onChange={(e) => handleChange(e, index, 'names')}
            />
          ))}
          <Typography variant="subtitle1" gutterBottom>
            Product Descriptions
          </Typography>
          {product.descriptions.map((description, index) => (
            <InputField
              key={index}
              label={`Description (Language ${description.languageCode})`}
              variant="outlined"
              fullWidth
              multiline
              rows={2}
              value={description.title}
              onChange={(e) => handleChange(e, index, 'descriptions')}
            />
          ))}
          <InputField
            label="Price*"
            name="price"
            variant="outlined"
            fullWidth
            value={product.price}
            onChange={handleFieldChange}
          />
          <InputField
            label="Discount Price"
            name="discountPrice"
            variant="outlined"
            fullWidth
            value={product.discountPrice}
            onChange={handleFieldChange}
          />
          <InputField
            label="Category*"
            name="category"
            variant="outlined"
            fullWidth
            value={product.category}
            onChange={handleFieldChange}
          />
          <InputField
            label="Season"
            name="season"
            variant="outlined"
            fullWidth
            value={product.season}
            onChange={handleFieldChange}
          />
          <InputField
            label="Code*"
            name="code"
            variant="outlined"
            fullWidth
            value={product.code}
            onChange={handleFieldChange}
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
