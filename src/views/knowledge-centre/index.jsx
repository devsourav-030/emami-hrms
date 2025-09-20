'use client'
import * as React from 'react';
import { useState } from 'react'

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { Grid, Button, Box, Divider, Paper } from '@mui/material';

import { encode } from '@configs/encryption';

import KnowledgeCard from '@components/card/KnowledgeCard'

export default function AccordionExpandIcon({ knoledgeItems , pageTitle }) {
   
    let filePath = `/uploads/knowledge-centre/`
    
    function getImage(category_image) {
        if (category_image === null || category_image === undefined || category_image === '') {
            return '/images/pages/Knowledge-center.png';
        } else {
            return `/uploads/knowledge-centre/${category_image}`
        }



    }

    return (
        <Paper className='rounded-xl p-6 '>
            <Grid container spacing={2} className='pb-10 flex justify-center'>
                <Grid item md={12} xs={12} className='mb-5'>
                    <Divider className='px-3'><Typography variant='h2' color='primary' className='font-semibold text-2xl capitalize mx-3'>{pageTitle}</Typography></Divider>

                </Grid>
                <Grid item md={3} lg={3} sm={6} xs={12}>
                        <KnowledgeCard
                            buttonText='All Items'
                            src='/images/pages/Knowledge-center.png'
                            altTag='all'
                            imgHeight='155'
                            //pageLink={item.site_url}
                            pageLink={`/knowledge-centre/view-details?category=${encode('all')}`}
                            buttonTextColor='text-slate-600'
                        ></KnowledgeCard>

                    </Grid>
                {knoledgeItems.map((item, index) => (
                    <Grid key={index} item md={3} lg={3} sm={6} xs={12}>
                        <KnowledgeCard
                            buttonText={item.title}
                            src={getImage(item.category_image)}
                            altTag={item.title}
                            imgHeight='155'
                            //pageLink={item.site_url}
                            pageLink={`/knowledge-centre/view-details?category=${encode(item.id)}`}
                            buttonTextColor='text-slate-600'
                        ></KnowledgeCard>

                    </Grid>
                ))}


            </Grid >
        </Paper >
    );
}
