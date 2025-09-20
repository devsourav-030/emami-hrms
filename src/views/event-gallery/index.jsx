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

export default function EventGallery({ events }) {
    function getImage(category_image) {
        if (category_image === null || category_image === undefined || category_image === '') {
            return '/images/pages/event-gallary.png';
        } else {
            return `/uploads/event-gallery/${category_image}`
        }
    }

    return (
        <Paper className='p-8 m-4'>

            <Typography variant='h2' color='primary' className='font-semibold text-2xl mb-4 text-center'>Event Gallery</Typography>

            <Divider></Divider>
            <Box className='flex flex-wrap justify-center mt-5'>
                {events.map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            width: { xs: '100%', sm: '48%', md: '30%', lg: '16%' }
                        }}
                        className='mx-3 my-3'
                    >
                        <CardDashboard
                            buttonText={item.title}
                            src={getImage(item.category_image)}
                            altTag={item.title}
                            imgHeight='155'
                            pageLink={`/event-gallery/view-gallery?ev=${encode(item.id)}`}
                            buttonTextColor='text-slate-600'
                        ></CardDashboard>
                    </Box>
                ))}
            </Box>
        </Paper>
    );
}
