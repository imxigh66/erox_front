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
  Typography
} from '@mui/material';
import { Edit, Delete, AddPhotoAlternate, AddCircle } from '@mui/icons-material'; // Импортируем иконку AddCircle для кнопки добавления размеров
import ProductTablePagination from './productTablePagination';
import { getProduct, updateProduct, deleteProduct } from '../../../../../Api/productApi';
import ImageUploadDrawer from './ImageUpload';
import SizeAddDrawer from './SizeAddDrawer'; // Импортируем компонент для добавления размеров

const columns = [
  { id: 'productId', label: 'Product ID' },
  { id: 'name', label: 'Name' },
  { id: 'description', label: 'Description' },
  { id: 'price', label: 'Price' },
  { id: 'discountPrice', label: 'Discount Price' },
  { id: 'category', label: 'Category' },
  { id: 'sizes', label: 'Sizes' },
  { id: 'season', label: 'Season' },
  { id: 'code', label: 'Code' },
  { id: 'images', label: 'Images' },
  { id: 'actions', label: 'Действия' },
];

const ProductTable = ({ search }) => {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [imageDrawerOpen, setImageDrawerOpen] = useState(false);
  const [sizeDrawerOpen, setSizeDrawerOpen] = useState(false); // Добавляем состояние для открытия панели добавления размеров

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
    row.names && row.names[0]?.title.toLowerCase().includes(search.toLowerCase())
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

  const handleImageUploadOpen = (productId) => {
    setSelectedProduct({ productId }); // Сохраняем выбранный продукт
    setImageDrawerOpen(true); // Открываем панель для загрузки изображений
  };

  const handleSizeAddOpen = (productId) => {
    setSelectedProduct({ productId }); // Сохраняем выбранный продукт
    setSizeDrawerOpen(true); // Открываем панель для добавления размеров
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedProduct(null);
  };

  const handleImageDrawerClose = () => {
    setImageDrawerOpen(false);
    setSelectedProduct(null);
  };

  const handleSizeDrawerClose = () => {
    setSizeDrawerOpen(false);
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
                    {column.id === 'sizes' 
                      ? row[column.id]?.map(size => size.size).join(', ') 
                      : column.id === 'name' 
                      ? row.names?.[0]?.title || 'Название не указано'
                      : column.id === 'description' 
                      ? row.descriptions?.[0]?.title || 'Описание не указано'
                      : column.id === 'category' 
                      ? row.category?.names?.[0]?.title || 'Категория не указана'
                      : column.id === 'images'
                      ? row.images?.map((image, idx) => (
                          <img key={idx} src={`http://172.20.10.2:999${image}`} alt="product" style={{ width: '50px', marginRight: '8px' }} />
                        )) || 'Изображения отсутствуют'
                      : row[column.id]}
                  </TableCell>
                ))}
                <TableCell>
                  <IconButton size="large" onClick={() => handleUpdate(row)}>
                    <Edit />
                  </IconButton>
                  <IconButton size="large" onClick={() => handleDelete(row.productId)}>
                    <Delete />
                  </IconButton>
                  <IconButton size="large" onClick={() => handleImageUploadOpen(row.productId)}>
                    <AddPhotoAlternate />
                  </IconButton>
                  <IconButton size="large" onClick={() => handleSizeAddOpen(row.productId)}>
                    <AddCircle />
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
                  name="names"
                  value={selectedProduct?.names?.[0]?.title || ''}
                  onChange={(e) => {
                    const updatedNames = selectedProduct?.names ? [...selectedProduct.names] : [];
                    if (updatedNames.length > 0) {
                      updatedNames[0].title = e.target.value;
                    } else {
                      updatedNames.push({ title: e.target.value });
                    }
                    handleFieldChange({ target: { name: 'names', value: updatedNames } });
                  }}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  name="descriptions"
                  value={selectedProduct?.descriptions?.[0]?.title || ''}
                  onChange={(e) => {
                    const updatedDescriptions = selectedProduct?.descriptions ? [...selectedProduct.descriptions] : [];
                    if (updatedDescriptions.length > 0) {
                      updatedDescriptions[0].title = e.target.value;
                    } else {
                      updatedDescriptions.push({ title: e.target.value });
                    }
                    handleFieldChange({ target: { name: 'descriptions', value: updatedDescriptions } });
                  }}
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
                  value={selectedProduct?.category?.names?.[0]?.title || ''}
                  onChange={(e) => {
                    const updatedCategory = { ...selectedProduct.category };
                    if (!updatedCategory.names) {
                      updatedCategory.names = [];
                    }
                    updatedCategory.names[0] = { ...updatedCategory.names[0], title: e.target.value };
                    handleFieldChange({ target: { name: 'category', value: updatedCategory } });
                  }}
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
              
            </Grid>
          )}
        </Box>
      </Drawer>

      <ImageUploadDrawer
        open={imageDrawerOpen}
        onClose={handleImageDrawerClose}
        productId={selectedProduct?.productId}
      />

      <SizeAddDrawer
        open={sizeDrawerOpen}
        onClose={handleSizeDrawerClose}
        productId={selectedProduct?.productId}
      />
    </>
  );
};

export default ProductTable;
