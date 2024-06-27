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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Select,
  MenuItem,
  Dialog,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { Visibility, Edit, ExpandMore, Delete } from '@mui/icons-material';
import UserCard from '../UserCard'; // Импортируем компонент UserCard

const columns = [
  { id: 'id', label: 'ID' },
  { id: 'customer', label: 'Customer Name' },
  { id: 'branch', label: 'Branch' },
  { id: 'paymentType', label: 'Payment Type' },
  { id: 'quantity', label: 'Quantity' },
  { id: 'registered', label: 'Registered' },
  { id: 'status', label: 'Status' },
  { id: 'action', label: 'Action' },
];

const createData = (id, customer, branch, paymentType, quantity, registered, status) => {
  return { id, customer, branch, paymentType, quantity, registered, status };
};

const initialRows = [
  createData('#790841', 'Joseph William 1', 'Toronto', 'Credit Card', 2500, '12.07.2018', 'Processing'),
  createData('#790842', 'Anshan Handgun 2', 'Toronto', 'Paytm', 5000, '12.07.2018', 'Pending'),
  createData('#798699', 'Larry Doe 3', 'Toronto', 'Net Banking', 2500, '12.07.2018', 'Complete'),
  createData('#790752', 'Sara Soudan 4', 'Toronto', 'Upi', 5000, '12.07.2018', 'Complete'),
  createData('#790955', 'Joseph William 5', 'Toronto', 'Credit Card', 2500, '12.07.2018', 'Pending'),
];

const OrderTable = ({ search }) => {
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [page, setPage] = useState(0);
  const [expandedRow, setExpandedRow] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleExpandClick = (rowId) => {
    setExpandedRow(expandedRow === rowId ? null : rowId);
  };

  const handleStatusChange = (event, row) => {
    row.status = event.target.value;
    setExpandedRow(null); // Закрыть после изменения статуса
  };

  const handleDelete = (rowId) => {
    const index = initialRows.findIndex((row) => row.id === rowId);
    if (index > -1) {
      initialRows.splice(index, 1);
      setExpandedRow(null); // Закрыть после удаления
    }
  };

  const handleUserClick = (customer) => {
    const user = {
      avatar: 'path_to_avatar.jpg',
      name: customer,
      title: 'Dynamic Operations Officer',
      description: 'Use the neural RSS application, then you can program the bluetooth firewall! #DOO',
      email: 'claudia_kuhn@yahoo.com',
      phone: '380-293-0177',
      location: 'Port Narcos',
    };

    const orders = initialRows.filter((row) => row.customer === customer);

    setSelectedUser({ user, orders });
  };

  const handleCloseDialog = () => {
    setSelectedUser(null);
  };

  const filteredRows = initialRows.filter((row) => row.customer.toLowerCase().includes(search.toLowerCase()));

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
              <React.Fragment key={row.id}>
                <TableRow>
                  {columns.map((column) => {
                    const value = row[column.id.toLowerCase()];
                    return (
                      <TableCell key={column.id}>
                        {column.id === 'customer' ? (
                          <Typography variant="body2" style={{ cursor: 'pointer', color: 'blue' }} onClick={() => handleUserClick(value)}>
                            {value}
                          </Typography>
                        ) : column.id === 'status' ? (
                          <span className={`status ${value.toLowerCase()}`}>{value}</span>
                        ) : column.id === 'action' ? (
                          <>
                            <IconButton onClick={() => handleExpandClick(row.id)}>
                              <ExpandMore />
                            </IconButton>
                            <IconButton>
                              <Visibility />
                            </IconButton>
                            <IconButton onClick={() => handleExpandClick(row.id)}>
                              <Edit />
                            </IconButton>
                            <IconButton onClick={() => handleDelete(row.id)}>
                              <Delete />
                            </IconButton>
                          </>
                        ) : (
                          value
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
                {expandedRow === row.id && (
                  <TableRow>
                    <TableCell colSpan={columns.length}>
                      <Accordion expanded={expandedRow === row.id}>
                        <AccordionSummary expandIcon={<ExpandMore />} onClick={() => handleExpandClick(row.id)}>
                          <Typography>Order Details</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="subtitle2">ID: {row.id}</Typography>
                          <Typography variant="subtitle2">Customer: {row.customer}</Typography>
                          <Typography variant="subtitle2">Branch: {row.branch}</Typography>
                          <Typography variant="subtitle2">Payment Type: {row.paymentType}</Typography>
                          <Typography variant="subtitle2">Quantity: {row.quantity}</Typography>
                          <Typography variant="subtitle2">Registered: {row.registered}</Typography>
                          <Select value={row.status} onChange={(event) => handleStatusChange(event, row)}>
                            <MenuItem value="Processing">Processing</MenuItem>
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Complete">Complete</MenuItem>
                          </Select>
                        </AccordionDetails>
                      </Accordion>
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredRows.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} />
      <Dialog open={!!selectedUser} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>User Details</DialogTitle>
        <DialogContent>
          {selectedUser && <UserCard user={selectedUser.user} orders={selectedUser.orders} />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OrderTable;
