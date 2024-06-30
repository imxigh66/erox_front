import React from 'react';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

const BillingHistory = () => (
  <Box>
    <Typography variant="h6" gutterBottom>Billing History</Typography>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Order No.</TableCell>
          <TableCell>Date</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Status</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>12877227695</TableCell>
          <TableCell>26 Feb 2021 9:16 am</TableCell>
          <TableCell>$56.32</TableCell>
          <TableCell>Awaiting</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>12901477937</TableCell>
          <TableCell>30 Jan 2021 2:54 pm</TableCell>
          <TableCell>$75.56</TableCell>
          <TableCell>Paid</TableCell>
        </TableRow>
        {/* Добавьте другие строки истории оплаты здесь */}
      </TableBody>
    </Table>
  </Box>
);

export default BillingHistory;
