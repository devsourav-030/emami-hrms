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
import TreeStruct from '@/components/tree/OrgChartTreeView ';
import OrganisationDetails from '@/components/OrgDetail';

/* Internal Component Imports */
import Link from '@components/Link';

const OrganisationChart = () => {

    const defaultExpandedItems = ['ceo1','p1', 'ts1', 'ts2', 'ts3'];




    return (

        <Box className='mt-5 mb-10 ml-5'>
            <TreeStruct orgDetails={OrganisationDetails} defaultExpandedItems={defaultExpandedItems} />
        </Box>

    );
}

export default OrganisationChart;
