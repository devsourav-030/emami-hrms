'use client'

import React, { useState } from 'react';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box } from '@mui/material';
import AddJobHistory from './AddJobHistory';

const JobHistoryInformation = () => {


  const handleEdit = (index) => {
    // Logic for handling edit action
    console.log(`Editing row ${index}`);
  };

  const handleDelete = (index) => {
    // Logic for handling delete action
    console.log(`Deleting row ${index}`);
  };

  const data = [
    {
      PreviousCompany: "ABC Corp",
      PreviousDesignation: "Software Engineer",
      JobDescription: "Developed web applications",
      fromDate: "2023-10-15",
      toDate: "2023-10-20",
      Months: 5,
    },
    {
      PreviousCompany: "XYZ Inc.",
      PreviousDesignation: "Frontend Developer",
      JobDescription: "Worked on UI/UX",
      fromDate: "2022-01-01",
      toDate: "2022-12-31",
      Months: 12,
    },
    {
      PreviousCompany: "LMN Solutions",
      PreviousDesignation: "Full Stack Developer",
      JobDescription: "Built full-stack applications",
      fromDate: "2021-06-01",
      toDate: "2021-12-31",
      Months: 7,
    },
  ];

  return (
    <div>
      <div className='flex justify-between mb-2'>
        <Typography component='h4' className='font-bold pb-3 text-xl'>Job History Details</Typography>
        <AddJobHistory />
      </div>

      <TableContainer component={Paper} className='mb-4'>
        <Table>
          <TableHead className='bg-primary'>
            <TableRow>
              <TableCell sx={{ width: '15%' }} className='text-white'>Previous Company</TableCell>
              <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white' align="right">Previous Designation</TableCell>
              <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white' align="right">From Date</TableCell>
              <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white' align="right">To Date</TableCell>
              <TableCell sx={{ width: '5%', textAlign: 'center' }} className='text-white' align="right">No. of Months</TableCell>
              <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white' align="right">Job Description</TableCell>
              <TableCell sx={{ width: '20%' }} className='text-white' align="right">Actions</TableCell> {/* Action column */}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index}>
                <TableCell sx={{ width: '15%' }} >{row.PreviousCompany}</TableCell>
                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.PreviousDesignation}</TableCell>
                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.fromDate}</TableCell>
                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.toDate}</TableCell>
                <TableCell sx={{ width: '5%', textAlign: 'center' }}>{row.Months}</TableCell>
                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.JobDescription}</TableCell>
                <TableCell sx={{ width: '20%' }} align="right">
                  {/* Edit and Delete buttons */}
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    onClick={() => handleEdit(index)}
                    sx={{ mr: 1 }}
                    className='mb-2'
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="small"
                    onClick={() => handleDelete(index)}
                    className='mb-2'
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>




    </div>
  );
};

export default JobHistoryInformation;
