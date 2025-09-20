'use client'

// React Imports
import { useState } from 'react'
import * as React from 'react';

/* MUI Imports */
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';

import QuarterChartTree from '@/components/tree/quarter/QuarterChartTreeView ';
import QuarterDetails from '@/components/QuarterDetails';

/* Internal Component Imports */
import Link from '@components/Link';

const OrganisationChart = () => {

    const defaultExpandedItems = ['q1', 'b1',];




    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    Quarter List
                                </Typography>
                            </Box>
                            <Box className='mt-5 mb-10 ml-5'>
                                <QuarterChartTree quartDetails={QuarterDetails} defaultExpandedItems={defaultExpandedItems} />
                            </Box>
                        </Grid>
                    </Grid>
                </Box>


            </CardContent>
        </Card>
    );
}

export default OrganisationChart;
