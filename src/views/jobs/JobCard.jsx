'use client'
import React from 'react';

import Link from 'next/link'

import { Card, CardContent, Typography, Button, Box } from '@mui/material';

import { encode } from '@configs/encryption';

// Next Imports
function getShortDescription(htmlString, wordLimit = 150) {
    // Create a temporary DOM element to parse the HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, "text/html");

    // Extract text content from the parsed HTML
    const text = doc.body.textContent || "";

    // Split into words and slice the first wordLimit words
    const words = text.split(/\s+/);
    const shortText = words.slice(0, wordLimit).join(" ");


    // Optionally add ellipsis if there are more words
    return words.length > wordLimit ? shortText + "..." : shortText;
}

const JobCard = ({ job }) => {
    //const //shortDescription = getShortDescription(job.job_description, 150);


    return (
        <Card style={{ marginBottom: '16px' }}>
            <CardContent>
                <Typography variant="h5" color="primary" className='mb-2 font-semibold capitalize'>{job.job_title}</Typography>
                <Typography className='mb-2 font-semibold text-slate-900'>{job.category}</Typography>
                <Typography variant="body2"><div dangerouslySetInnerHTML={{ __html: getShortDescription(job.job_description, 50) }} /></Typography>

                <Box className='flex justify-end'>
                    <Link href={`/jobs/job-details?jobID=${encode(job.id)}`} >
                        <Button variant="outline" size='small' color="primary" className='mt-3 font-semibold text-primary'>
                            View Details
                        </Button>
                    </Link>
                </Box>

            </CardContent>
        </Card >
    );
};

export default JobCard;
