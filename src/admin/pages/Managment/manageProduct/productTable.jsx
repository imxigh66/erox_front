import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
  Paper,
  Drawer,
  Button,
  TextField,
  Grid,
} from '@mui/material';
import { MoreVert, Edit, Delete } from '@mui/icons-material';
import ProductTablePagination from './productTablePagination';
import { getProduct, updateProduct, deleteProduct } from '../../../../../Api/productApi';
import { Typography } from '@mui/material';

const columns = [
  { id: 'productId', label: 'Product ID' },
  { id: 'name', label: 'Name' },
  { id: 'price', label: 'Price' },
  { id: 'discountPrice', label: 'Discount Price' },
  { id: 'category', label: 'Category' },
  { id: 'sizes', label: 'Sizes' },
  { id: 'color', label: 'Color' },
  { id: 'image', label: 'Image' },
  { id: 'season', label: 'Season' },
  { id: 'code', label: 'Code' },
];

const ProductTable = ({ search }) => {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProduct();
        setRows(response.data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    fetchProducts();
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredRows = rows.filter((row) =>
    row.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setRows(rows.filter(row => row.productId !== id)); // Обновляем таблицу после удаления
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  const handleUpdate = (product) => {
    setSelectedProduct(product);
    setDrawerOpen(true); // Открываем панель для редактирования
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedProduct(null);
  };

  const handleUpdateSubmit = async () => {
    try {
      await updateProduct(selectedProduct.productId, selectedProduct);
      setDrawerOpen(false);
      setSelectedProduct(null);
      // Обновляем данные после успешного обновления
      const response = await getProduct();
      setRows(response.data);
    } catch (error) {
      console.error('Failed to update product:', error);
    }
  };

  const handleFieldChange = (e) => {
    setSelectedProduct({
      ...selectedProduct,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ maxWidth: '100%', height: '100%', padding: '10px' }}>
        <Table
          aria-label="product table"
          sx={{
            fontSize: '1.5rem',
            '& .MuiTableCell-root': {
              padding: '16px',
            },
          }}
        >
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  sx={{ fontWeight: 'bold', fontSize: '1.3rem', padding: '16px' }}
                >
                  {column.label}
                </TableCell>
              ))}
              <TableCell sx={{ fontWeight: 'bold', fontSize: '1.3rem', padding: '16px' }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow hover key={row.productId}>
                {columns.map((column) => (
                  <TableCell key={column.id} sx={{ fontSize: '1.3rem', padding: '16px' }}>
                    {column.id === 'sizes' ? row[column.id].map(size => size.size).join(', ') : row[column.id]}
                  </TableCell>
                ))}
                <TableCell>
                  <IconButton size="large" onClick={() => handleUpdate(row)}>
                    <Edit />
                  </IconButton>
                  <IconButton size="large" onClick={() => handleDelete(row.productId)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Box display="flex" justifyContent="flex-end" mt={2}>
          <ProductTablePagination
            count={filteredRows.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onChangePage={handleChangePage}
            onChangeRowsPerPage={handleChangeRowsPerPage}
          />
        </Box>
      </TableContainer>

      <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerClose}>
        <Box sx={{ width: 400, padding: '16px' }}>
          <Typography variant="h6" gutterBottom>
            Edit Product
          </Typography>
          {selectedProduct && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Product Name"
                  name="name"
                  value={selectedProduct.name}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  name="description"
                  value={selectedProduct.description}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Price"
                  name="price"
                  value={selectedProduct.price}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Discount Price"
                  name="discountPrice"
                  value={selectedProduct.discountPrice}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Category"
                  name="category"
                  value={selectedProduct.category}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Color"
                  name="color"
                  value={selectedProduct.color}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Season"
                  name="season"
                  value={selectedProduct.season}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Code"
                  name="code"
                  value={selectedProduct.code}
                  onChange={handleFieldChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={handleUpdateSubmit}>
                  Update
                </Button>
                <Button variant="outlined" color="secondary" onClick={handleDrawerClose} sx={{ ml: 2 }}>
                  Cancel
                </Button>
              </Grid>
            </Grid>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default ProductTable;
