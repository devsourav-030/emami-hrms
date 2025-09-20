'use client'

import React, { useState } from 'react';

import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box } from '@mui/material';

import LeaveInformation from './LeaveInformation';
import LeaveRequest from './LeaveRequest';


const LeaveDetails = () => {
  const [selectedBack, setSelectedBack] = useState(false); // State to track the selected leave row

  const handleBackClick = () => {
    setSelectedBack(true); // Set the selected leave to display its details
  };

  const [leaveForm, setLeaveForm] = useState(false);

  const handleLeaveClick = () => {
    setLeaveForm(!leaveForm); // Set the selected leave to display its details
  };


  const data = [
    {
      action: "Approved", // or "Reject", "Pending"
      leaveType: "Casual Leave", // or "Sick Leave", "Earned Leave", etc.
      reason: "Personal reasons",
      fromDate: "2023-10-15", // YYYY-MM-DD format
      toDate: "2023-10-20",
      days: 5,
      appliedOn: "2023-10-10"
    },
    {
      action: "Rejected",
      leaveType: "Sick Leave",
      reason: "Doctor's appointment",
      fromDate: "2023-11-01",
      toDate: "2023-11-03",
      days: 3,
      appliedOn: "2023-10-25"
    },
    {
      action: "Approved",
      leaveType: "Casual Leave",
      reason: "Family emergency",
      fromDate: "2023-12-12",
      toDate: "2023-12-15",
      days: 4,
      appliedOn: "2023-11-15"
    },
  ];

  return (
    <div>
      {!selectedBack ? (
        <>
          <Typography component='h4' className='font-bold pb-3 text-xl'>Leave Details Information</Typography>
          <TableContainer component={Paper} className='mb-4'>
            <Table>
              <TableHead className='bg-primary'>
                <TableRow>
                  <TableCell className='text-white'>Action</TableCell>
                  <TableCell className='text-white'>Leave Type</TableCell>
                  <TableCell className='text-white'>Reason</TableCell>
                  <TableCell className='text-white'>From Date</TableCell>
                  <TableCell className='text-white'>To Date</TableCell>
                  <TableCell className='text-white'>Days</TableCell>
                  <TableCell className='text-white'>Applied On</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.action}</TableCell>
                    <TableCell>{row.leaveType}</TableCell>
                    <TableCell>{row.reason}</TableCell>
                    <TableCell>{row.fromDate}</TableCell>
                    <TableCell>{row.toDate}</TableCell>
                    <TableCell>{row.days}</TableCell>
                    <TableCell>{row.appliedOn}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box className='flex '>
            <LeaveRequest className='mt-4  ms-4' />
            <Button variant='outlined' type='submit' className='ms-4' onClick={handleBackClick}>
              Back
            </Button>
          </Box>
        </>
      ) : (
        <LeaveInformation />
      )}
    </div>
  );
};

export default LeaveDetails;
