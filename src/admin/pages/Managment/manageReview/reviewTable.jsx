import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TablePagination,
} from '@mui/material';
import { Visibility, Edit } from '@mui/icons-material';
import EditReviewDialog from './editReviewDialog'; // Импортируем компонент EditReviewDialog

const columns = [
  { id: 'productName', label: 'Product Name' },
  { id: 'author', label: 'Author' },
  { id: 'review', label: 'Review' },
  { id: 'rating', label: 'Rating' },
  { id: 'date', label: 'Date' },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Action' },
];

const createData = (productName, author, review, rating, date, status) => {
  return { productName, author, review, rating, date, status };
};

const initialRows = [
  createData('Apple Watch Series 1', 'Joseph William', 'The Series 4 is a significant step up...', 4, '12.07.2018', 'Complete'),
  createData('Apple X2 2', 'Anshan Handgun', 'The Series 4 is a significant step up...', 5, '12.07.2018', 'Processing'),
  createData('Apple Watch Series 3', 'Larry Doe', 'The Series 4 is a significant step up...', 4, '12.07.2018', 'Processing'),
  createData('Apple Watch Series 4', 'Joseph William', 'The Series 4 is a significant step up...', 3, '12.07.2018', 'Confirm'),
  createData('Apple X2 5', 'Anshan Handgun', 'The Series 4 is a significant step up...', 2, '12.07.2018', 'Processing'),
];

const ReviewTable = ({ search }) => {
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [page, setPage] = useState(0);
  const [selectedReview, setSelectedReview] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleEditClick = (review) => {
    setSelectedReview(review);
  };

  const handleCloseDialog = () => {
    setSelectedReview(null);
  };

  const handleSave = (editedReview) => {
    // Логика сохранения изменений
    console.log('Edited Review:', editedReview);
    handleCloseDialog();
  };

  const filteredRows = initialRows.filter((row) =>
    row.productName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.id}>{column.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.productName}>
                {columns.map((column) => {
                  const value = row[column.id];
                  return (
                    <TableCell key={column.id}>
                      {column.id === 'status' ? (
                        <span className={`status ${value.toLowerCase()}`}>{value}</span>
                      ) : column.id === 'rating' ? (
                        Array.from({ length: 5 }, (_, i) => (
                          <span key={i} style={{ color: i < value ? '#ffc107' : '#e4e5e9' }}>
                            ★
                          </span>
                        ))
                      ) : column.id === 'action' ? (
                        <>
                          <IconButton>
                            <Visibility />
                          </IconButton>
                          <IconButton onClick={() => handleEditClick(row)}>
                            <Edit />
                          </IconButton>
                        </>
                      ) : (
                        value
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      {selectedReview && (
        <EditReviewDialog
          open={Boolean(selectedReview)}
          onClose={handleCloseDialog}
          review={selectedReview}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default ReviewTable;
