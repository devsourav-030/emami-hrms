'use client';

import React from 'react';

import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Paper, Typography, Box
} from '@mui/material';

const RatingTable = ({ data, tableHead, totalCount }) => {


    // Calculate totals
    const totalIdealCount = data.reduce((sum, row) => sum + row.idealCount, 0);
    const totalActualCount = data.reduce((sum, row) => sum + row.actualCount, 0);
    const totalActualPercentage = data.reduce((sum, row) => sum + row.actual, 0);

    return (
        <Box>
            <Typography component='h3' className='font-bold text-lg text-slate-700 mb-2'>
                {tableHead}
            </Typography>
            <TableContainer component={Paper} className="shadow-md">
                <div className="min-w-max overflow-x-auto">
                    <Table className="min-w-full border-collapse">
                        <TableHead className='bg-primary'>
                            <TableRow>
                                <TableCell width='10px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Rating Scale</strong>
                                </TableCell>
                                <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Rating Description</strong>
                                </TableCell>
                                <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Ideal Bell Curve %</strong>
                                </TableCell>
                                <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Actual Bell Curve %</strong>
                                </TableCell>
                                <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Ideal Count</strong>
                                </TableCell>
                                <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'>
                                    <strong>Actual Count</strong>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.map((row) => (
                                <TableRow key={row.rating}>
                                    <TableCell className='p-2 text-center'>{row.rating}</TableCell>
                                    <TableCell className='p-2 text-center'>{row.description}</TableCell>
                                    <TableCell className='p-2 text-center'>{row.ideal}%</TableCell>
                                    <TableCell className='p-2 text-center'>{row.actual.toFixed(2)}%</TableCell>
                                    <TableCell className='p-2 text-center'>{row.idealCount}</TableCell>
                                    <TableCell className='p-2 text-center'>{row.actualCount}</TableCell>
                                </TableRow>
                            ))}
                            <TableRow>
                                <TableCell colSpan={2} className='p-2 text-center'><strong>TOTAL</strong></TableCell>
                                <TableCell className='p-2 text-center'><strong>100%</strong></TableCell>
                                <TableCell className='p-2 text-center'><strong>{totalActualPercentage.toFixed(2)}%</strong></TableCell>
                                <TableCell className='p-2 text-center'><strong>{totalCount}</strong></TableCell>
                                <TableCell className='p-2 text-center'><strong>{totalActualCount}</strong></TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </TableContainer>
        </Box>
    );
};

export default RatingTable;
