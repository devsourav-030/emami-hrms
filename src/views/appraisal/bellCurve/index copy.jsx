'use client';

import React from 'react';

import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Paper, Typography, Grid
} from '@mui/material';

import RatingTable from '@/views/appraisal/bellCurve/ratingTable'; // adjust path if needed
import PerformanceChart from '@/views/appraisal/bellCurve/bellCurve'; // adjust path if needed



const BellCurveView = ({ totalUserCount, apprisalData }) => {
    const totalIdealCount = 0;
    const totalActualCount = 0;

    const apprisal_users_nonofficer = [
        { rating: 5, description: 'Far Exceeds Expectations', ideal: 10, actual: 6, idealCount: 4, actualCount: 4 },
        { rating: 4, description: 'Exceeds Expectations', ideal: 10, actual: 16, idealCount: 4, actualCount: 5 },
        { rating: 3, description: 'Meets Expectations', ideal: 70, actual: 69, idealCount: 28, actualCount: 20 },
        { rating: 2, description: 'Partially Meets Expectations', ideal: 5, actual: 8, idealCount: 2, actualCount: 1 },
        { rating: 1, description: 'Below Expectations', ideal: 5, actual: 0.44, idealCount: 2, actualCount: 0 }
    ];

    const apprisal_users_officer = [
        { rating: 5, description: 'Far Exceeds Expectations', ideal: 10, actual: 13, idealCount: 1, actualCount: 1 },
        { rating: 4, description: 'Exceeds Expectations', ideal: 10, actual: 34, idealCount: 1, actualCount: 1 },
        { rating: 3, description: 'Meets Expectations', ideal: 70, actual: 48, idealCount: 7, actualCount: 8 },
        { rating: 2, description: 'Partially Meets Expectations', ideal: 5, actual: 4, idealCount: 1, actualCount: 0 },
        { rating: 1, description: 'Below Expectations', ideal: 5, actual: 0.83, idealCount: 1, actualCount: 0 }
    ];

    const total_data = [
        { rating: 5, description: 'Far Exceeds Expectations', ideal: 10, actual: 13, idealCount: 4, actualCount: 5 },
        { rating: 4, description: 'Exceeds Expectations', ideal: 10, actual: 15, idealCount: 4, actualCount: 6 },
        { rating: 3, description: 'Meets Expectations', ideal: 70, actual: 70, idealCount: 28, actualCount: 28 },
        { rating: 2, description: 'Partially Meets Expectations', ideal: 3, actual: 4, idealCount: 2, actualCount: 1 },
        { rating: 1, description: 'Below Expectations', ideal: 5, actual: 0, idealCount: 2, actualCount: 0 }
    ];


    return (
        <Grid container spacing={4} className="rounded-lg mt-2">
            <Grid item xs={12}>
                <Typography component='h5' color='primary' className=' text-center text-lg font-semibold'>DEPARTMENT - ELECTRICAL</Typography>
            </Grid>

            <Grid item md={6} xs={12}>
                <Typography component='h3' className='font-bold text-lg text-slate-700 mb-2'>BELOW ASST MANAGER</Typography>
                <TableContainer component={Paper} className="shadow-md">
                    <div className="min-w-max overflow-x-auto">
                        <Table className="min-w-full border-collapse">
                            <TableHead className='bg-primary'>
                                <TableRow >
                                    <TableCell width='10px' className='text-sm font-medium text-white text-center p-2'><strong>Rating Scale</strong></TableCell>
                                    <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'><strong>Rating Description</strong></TableCell>
                                    <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'><strong>Ideal Bell Curve %</strong></TableCell>
                                    <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'><strong>Actual Bell Curve %</strong></TableCell>
                                    <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'><strong>Ideal Count</strong></TableCell>
                                    <TableCell width='50px' className='text-sm font-medium text-white text-center p-2'><strong>Actual Count</strong></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {apprisal_users_nonofficer.map((row) => (
                                    <TableRow key={row.rating}>
                                        <TableCell className='p-2 text-center'>{row.rating}</TableCell>
                                        <TableCell className='p-2 text-center'>{row.description}</TableCell>
                                        <TableCell className='p-2 text-center'>{row.ideal}%</TableCell>
                                        <TableCell className='p-2 text-center'>{row.actual}%</TableCell>
                                        <TableCell className='p-2 text-center' >{row.idealCount}</TableCell>
                                        <TableCell className='p-2 text-center'>{row.actualCount}</TableCell>
                                    </TableRow>
                                ))}
                                <TableRow>
                                    <TableCell colSpan={2} className='p-2 text-center'><strong>TOTAL</strong></TableCell>
                                    <TableCell className='p-2 text-center'><strong>100%</strong></TableCell>
                                    <TableCell className='p-2 text-center'><strong>100%</strong></TableCell>
                                    <TableCell className='p-2 text-center'><strong>{totalIdealCount}</strong></TableCell>
                                    <TableCell className='p-2 text-center'><strong>{totalActualCount}</strong></TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </TableContainer>

            </Grid>

            <Grid item md={6} xs={12} className='pt-12'>
                <PerformanceChart bellHd='Overall Performance Rating – Expected vs Actual' />
            </Grid>
        </Grid>

    )
};

export default BellCurveView;
