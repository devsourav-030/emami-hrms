'use client'

import React, { useState } from 'react';

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box, Button } from '@mui/material';

import LeaveDetails from './LeaveDetails';

const LeaveInformation = () => {
  const [selectedLeave, setSelectedLeave] = useState(null); // State to track the selected leave row

  const leaveData = [
    { id: 1, limit: '30 Days', used: '5 Days', balance: '25 Days', year: '2024' },
    { id: 2, limit: '30 Days', used: '10 Days', balance: '20 Days', year: '2023' },
    { id: 3, limit: '30 Days', used: '18 Days', balance: '22 Days', year: '2022' },
  ];

  const handleRowClick = (leave) => {
    setSelectedLeave(leave); // Set the selected leave to display its details
  };

  return (
    <div>
      {!selectedLeave ? (
        <>
          <Typography component='h4' className='font-bold pb-3 text-xl'>Leave Information</Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow className='bg-primary text-white'>
                  <TableCell className='font-semibold text-white'>Allotted Leave Limit</TableCell>
                  <TableCell align="right" className='font-semibold text-white'>Used Leave</TableCell>
                  <TableCell align="right" className='font-semibold text-white'>Leave Balance</TableCell>
                  <TableCell align="right" className='font-semibold text-white'>Allotted Year</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {leaveData.map((leave) => (
                  <TableRow
                    key={leave.id}
                    hover
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleRowClick(leave)}
                  >
                    <TableCell>{leave.limit}</TableCell>
                    <TableCell align="right">{leave.used}</TableCell>
                    <TableCell align="right">{leave.balance}</TableCell>
                    <TableCell align="right">{leave.year}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

        </>
      ) : (
        <LeaveDetails leave={selectedLeave} /> // Render LeaveDetails component with selectedLeave data
      )}
    </div>
  );
};

export default LeaveInformation;
