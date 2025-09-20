'use client'
import * as React from 'react';
import { useState } from 'react'

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Grid, Button, Box, Paper, Divider } from '@mui/material';

import CardDashboard from '@components/card/CardDashboard'

export default function AccordionExpandIcon({ knoledgeItems, categoryName }) {
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const filePath = `/uploads/notice-board/`

    return (
        <Paper className='px-6 pb-8 pt-6 bg-gradient-to-r from-gray-50 to-slate-50'>
            <Grid container spacing={5} sx={{ minWidth: '350px' }} className='my-4'>
                <Grid item md={12} xs={12}>
                    <Typography variant='h3' color='primary' className='font-semibold text-center text-2xl mb-4 capitalize'>{categoryName}</Typography>
                    <Divider className='border border-y-1 border-gray-300 mt-4 mb-2' />
                </Grid>

                <Grid item md={12} xs={12}>
                    {knoledgeItems.map((item, index) => (
                        <React.Fragment key={index}>
                            <Accordion
                                expanded={expanded === `panel${index}`}
                                onChange={handleChange(`panel${index}`)}
                            >
                                <AccordionSummary
                                    expandIcon={<i className="ri-arrow-down-s-line" />}
                                    aria-controls={`panel${index}-content`}
                                    id={`panel${index}-header`}
                                >
                                    <Typography component="span" className='text-left text-xl font-semibold text-primary'>{item.title}</Typography>
                                </AccordionSummary>
                                <AccordionDetails className='bg-gray-50 py-4 px-6'>
                                    <Box className='text-right my-2'>
                                        <Typography component="span" className='font-semibold text-primary'>Published On <Typography component="span" className='font-semibold text-gray-900'>{item.created_on}</Typography></Typography>
                                    </Box>

                                    <Divider className='border border-y-1 border-gray-300' />
                                    <Typography className='mt-4 font-semibold text-gray-900 text-lg'>Details</Typography>
                                    <Box dangerouslySetInnerHTML={{ __html: item.post_description }} className='py-2' />
                                    <Box mb={1} >
                                        <Typography className='my-2 font-semibold text-gray-900 text-lg'>Attachments</Typography>
                                        {item.files && item.files.length > 0 ? (

                                            item.files.map((file, idx) => (

                                                <a key={idx}  href={`${filePath}${file.upload_file_name}`} download className='block'>

                                                    <Button startIcon={<i className="ri-download-cloud-2-line" />}>
                                                        {file.upload_file_name}
                                                    </Button>
                                                </a>

                                            ))
                                        ) : (
                                            <Typography>No files available</Typography>
                                        )}
                                    </Box>
                                </AccordionDetails>
                            </Accordion>
                        </React.Fragment>
                    ))}
                </Grid>
            </Grid>
        </Paper>
    );
}
