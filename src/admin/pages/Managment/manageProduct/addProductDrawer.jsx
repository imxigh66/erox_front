import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
} from '@mui/material';
import { styled } from '@mui/system';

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
    category: '',
    barcode: '',
    sku: '',
    price: '',
    discount: '',
    quantity: '',
    brand: '',
    weight: '',
    extraShippingFee: '',
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    // Логика добавления продукта
    onClose();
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
            select
            label="Select Category*"
            name="category"
            variant="outlined"
            fullWidth
            value={product.category}
            onChange={handleChange}
          >
            <MenuItem value="">
              <em>Please select Category</em>
            </MenuItem>
            <MenuItem value="category1">Category 1</MenuItem>
            <MenuItem value="category2">Category 2</MenuItem>
          </InputField>
          <InputField
            label="Barcode*"
            name="barcode"
            variant="outlined"
            fullWidth
            value={product.barcode}
            onChange={handleChange}
          />
          <InputField
            label="SKU*"
            name="sku"
            variant="outlined"
            fullWidth
            value={product.sku}
            onChange={handleChange}
          />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputField
                label="Price*"
                name="price"
                variant="outlined"
                fullWidth
                value={product.price}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={6}>
              <InputField
                label="Discount"
                name="discount"
                variant="outlined"
                fullWidth
                value={product.discount}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputField
                label="Quantity*"
                name="quantity"
                variant="outlined"
                fullWidth
                value={product.quantity}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={6}>
              <InputField
                label="Brand*"
                name="brand"
                variant="outlined"
                fullWidth
                value={product.brand}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputField
                label="Weight"
                name="weight"
                variant="outlined"
                fullWidth
                value={product.weight}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={6}>
              <InputField
                label="Extra Shipping Fee"
                name="extraShippingFee"
                variant="outlined"
                fullWidth
                value={product.extraShippingFee}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
          <InputField
            label="Product Images*"
            name="images"
            variant="outlined"
            fullWidth
            value={product.images}
            onChange={handleChange}
            helperText="Drop file here to upload"
            InputProps={{
              readOnly: true,
            }}
          />
          <ActionsBox>
            <Button variant="contained" color="primary" onClick={handleSubmit}>
              Create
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
