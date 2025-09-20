'use client'

import React, { useState } from 'react';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box } from '@mui/material';

//import LeaveInformation from './LeaveInformation';
//import LeaveRequest from './LeaveRequest';

const TimeOffice = () => {
  const [selectedBack, setSelectedBack] = useState(false); // State to track the selected leave row

  const handleBackClick = () => {
    setSelectedBack(true); // Set the selected leave to display its details
  };

  const [leaveForm, setLeaveForm] = useState(false);

  const handleLeaveClick = () => {
    setLeaveForm(!leaveForm); // Toggle the leave form visibility
  };

  const data = [
    { id: 1, name: 'John Doe', time: '2023-10-15, 09:50AM' },
    { id: 2, name: 'Jane Smith', time: '2023-10-15, 10:15AM' },
    { id: 3, name: 'Alice Johnson', time: '2023-10-15, 10:45AM' },
    { id: 4, name: 'Robert Brown', time: '2023-10-15, 11:00AM' },
    { id: 5, name: 'Emily Davis', time: '2023-10-15, 11:30AM' },
    { id: 6, name: 'Michael Wilson', time: '2023-10-15, 12:00PM' },
    { id: 7, name: 'Sophia Martinez', time: '2023-10-15, 12:30PM' },
    { id: 8, name: 'William Moore', time: '2023-10-15, 01:00PM' },
    { id: 9, name: 'Olivia Taylor', time: '2023-10-15, 01:30PM' },
    { id: 10, name: 'Liam Anderson', time: '2023-10-15, 02:00PM' },
  ];

  return (
    <div>
      {!selectedBack ? (
        <>
          <Typography component='h4' className='font-bold pb-3 text-xl mt-5'>Time Office</Typography>
          <TableContainer sx={{ width: "50%" }} component={Paper} className='mb-4'>
            <Table>
              <TableHead className='bg-primary'>
                <TableRow>
                  <TableCell className='text-white'>Id</TableCell>
                  <TableCell className='text-white text-center'>Name</TableCell>
                  <TableCell className='text-white text-right'>Date/Time</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell className='text-center'>{row.name}</TableCell>
                    <TableCell className='text-right'>{row.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

        </>
      ) : (
        LeaveInformation

      )}
    </div>
  );
};

export default TimeOffice;
