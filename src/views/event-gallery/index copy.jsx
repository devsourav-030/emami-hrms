'use client'
import * as React from 'react';
import { useState } from 'react'

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Grid, Button, Box, Paper, Divider } from '@mui/material';

import { encode } from '@configs/encryption';

import CardDashboard from '@components/card/CardDashboard'

export default function AccordionExpandIcon({ knoledgeItems }) {
    let filePath = `/upload/ltafile/`

    function getImage(category_image) {
        if (category_image === null || category_image === undefined) {
            return '/images/pages/notice-board.png';
        } else {
            return `/upload/notice-board/${category_image}`
        }



    }

    return (
        <Paper className='p-8 m-4'>

            <Typography variant='h2' color='primary' className='font-semibold text-xl mb-4  text-center' >Notice Board</Typography>

            <Divider></Divider>
            <Box className='flex flex-wrap justify-center mt-5'>
                {knoledgeItems.map((item, index) => (
                    <Box key={index} sx={{ 
                        width: { xs: '100%', sm: '48%', md: '30%', lg: '16%' } 
                    }}  className='mx-3 my-3'>
                        <CardDashboard
                            buttonText={item.title}
                            src={getImage(item.category_image)}
                            altTag={item.title}
                            imgHeight='155'
                            pageLink={`/notice-board/view-details?category=${encode(item.id)}`}
                            buttonTextColor='text-slate-600'
                        ></CardDashboard>
                    </Box>
                ))}
            </Box>
        </Paper>
    );
}
