'use client'

import React, { useState } from 'react';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';
import AddJobPosition from './AddJobPositions';

const EmpPositionInformation = () => {

    const handleEdit = (index) => {
        // Logic for handling edit action
        console.log(`Editing row ${index}`);
    };

    const handleDelete = (index) => {
        // Logic for handling delete action
        console.log(`Deleting row ${index}`);
    };

    // Updated data according to table head
    const data = [
        {
            Positions: "Software Engineer",
            JobTitle: "Developer",
            JobDescription: "Developed web applications",
        },
        {
            Positions: "Frontend Developer",
            JobTitle: "UI/UX Specialist",
            JobDescription: "Worked on UI/UX design",
        },
        {
            Positions: "Full Stack Developer",
            JobTitle: "Full-Stack Engineer",
            JobDescription: "Built full-stack applications",
        },
    ];

    return (
        <div>
            <div className='flex justify-between mb-2'>
                <Typography component='h4' className='font-bold pb-3 text-xl'>Positions</Typography>
                <AddJobPosition />
            </div>

            <TableContainer component={Paper} className='mb-4'>
                <Table>
                    <TableHead className='bg-primary'>
                        <TableRow>
                            <TableCell sx={{ width: '5%' }} className='text-white'>Sr. No</TableCell>
                            <TableCell sx={{ width: '20%', textAlign: 'center' }} className='text-white'>Positions</TableCell>
                            <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white'>Job Title</TableCell>
                            <TableCell sx={{ width: '15%', textAlign: 'center' }} className='text-white'>Job Description</TableCell>
                            <TableCell sx={{ width: '20%' }} className='text-white' align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell sx={{ width: '5%' }}>{index + 1}</TableCell>
                                <TableCell sx={{ width: '20%', textAlign: 'center' }}>{row.Positions}</TableCell>
                                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.JobTitle}</TableCell>
                                <TableCell sx={{ width: '15%', textAlign: 'center' }}>{row.JobDescription}</TableCell>
                                <TableCell sx={{ width: '20%' }} align="right">
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        size="small"
                                        onClick={() => handleEdit(index)}
                                        sx={{ mr: 1 }}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        size="small"
                                        onClick={() => handleDelete(index)}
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

export default EmpPositionInformation;
