'use client'

// React Imports
import { useState } from 'react'
import * as React from 'react';

/* MUI Imports */
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';



/* Internal Component Imports */
import TreeStruct from '@/components/tree/OrgChartTreeView ';


const TopManagement = ({ managemnt }) => {


    console.log(managemnt);
    const defaultExpandedItems = ['p1'];

    return (
        <Card className='m-2 p-5'>
            <CardContent className='p-5 m-auto block'>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6', textAlign: 'left' }}>
                    Top Management
                </Typography>

                <Box className='mt-2 mb-10 flex justify-start ml-2'>
                    <TreeStruct orgDetails={managemnt} defaultExpandedItems={defaultExpandedItems} className='mt-0 mb-10' />
                </Box>




            </CardContent>
        </Card>
    );
}

export default TopManagement;
