'use client'
import * as React from 'react';

import Typography from '@mui/material/Typography';
import { Box, Paper, Divider } from '@mui/material';
import CardDashboard from '@components/card/CardDashboard'

const cardData = [
    { text: 'Monthly', src: '/upload/wall-of-fame/monthly_award.png', link: '/hr/wall-of-fame/monthly-wall', color: 'text-primary' },
    { text: 'Quarterly', src: '/upload/wall-of-fame/quarterly.png', link: '/hr/wall-of-fame/quarterly-wall', color: 'text-primary' },
    { text: 'Annual', src: '/upload/wall-of-fame/annual.png', link: '/hr/wall-of-fame/annual-wall', color: 'text-primary' },
  
]    
export default function EventGallery() {

    function getImage(category_image) {
        if (category_image === null || category_image === undefined || category_image === '') {
            return '/images/pages/event-gallary.png';
        } else {
            return `/upload/notice-board/${category_image}`
        }
    }

    return (
        <Paper className='p-8 m-4'>
            <Typography variant='h2' color='primary' className='font-bold text-2xl mb-4 text-center'>Wall Of Fame Admin Settings </Typography>
            <Divider></Divider>
            <Box className='flex flex-wrap justify-center mt-5'>
            
                {cardData.map(({ text, src, link, color, children }, index) => (
                        <Box 
                        key={index} 
                        sx={{ 
                            width: { xs: '100%', sm: '48%', md: '30%', lg: '16%' } 
                        }} 
                        className='mx-3 my-3'
                    >
                          <CardDashboard
                            buttonText={text}
                            src={src}
                            altTag={text}
                            target='_blank'
                            //imgHeight='80%' // Responsive image height
                            pageLink={link}
                            buttonTextColor={color}
                          >  
                          </CardDashboard>
                        </Box>
                      ))}
            </Box>
        </Paper>
    );
}
