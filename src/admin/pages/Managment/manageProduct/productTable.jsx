import React, { useState } from 'react';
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
} from '@mui/material';
import { MoreVert } from '@mui/icons-material';
import ProductTablePagination from './productTablePagination';

const columns = [
  { id: 'id', label: 'ID' },
  { id: 'name', label: 'Product Name' },
  { id: 'category', label: 'Category' },
  { id: 'price', label: 'Price' },
  { id: 'date', label: 'Date' },
  { id: 'qty', label: 'QTY' },
  { id: 'action', label: 'Action' },
];

const createData = (id, name, category, price, date, qty) => {
  return { id, name, category, price, date, qty };
};

const initialRows = [
  createData('#790841', 'Samsung TV 32" LED Retina', 'Television', '2500$', '12.07.2018', 5),
  createData('#790842', 'Iphone 11 Pro Max', 'Television', '5000$', '12.07.2018', 2),
  createData('#798699', 'Samsung TV 34" LED Retina', 'Television', '2500$', '12.07.2018', 5),
  createData('#790752', 'Iphone 12 Pro Max', 'Television', '5000$', '12.07.2018', 2),
  createData('#790955', 'Samsung TV 36" LED Retina', 'Television', '2500$', '12.07.2018', 5),
];

const ProductTable = ({ search }) => {
  const [rows, setRows] = useState(initialRows);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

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

  return (
    <TableContainer component={Paper} sx={{ maxWidth: '100%', height: '100%', padding: '10px' }}>
      <Table
        aria-label="product table"
        sx={{
          fontSize: '1.5rem', // Увеличиваем размер шрифта
          '& .MuiTableCell-root': {
            padding: '16px', // Увеличиваем padding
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
            <TableRow hover key={row.id}>
              {columns.map((column) => (
                <TableCell key={column.id} sx={{ fontSize: '1.3rem', padding: '16px' }}>
                  {row[column.id]}
                </TableCell>
              ))}
              <TableCell>
                <IconButton size="large">
                  <MoreVert />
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
  );
};

export default ProductTable;
