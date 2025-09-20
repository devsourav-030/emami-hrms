import React from 'react';
import { Card, CardContent, Typography, Button } from '@mui/material';

const JobCard = ({ job }) => {
    return (
        <Card style={{ marginBottom: '16px' }}>
            <CardContent>
                <Typography variant="h5" color="primary" className='mb-2 font-semibold'>{job.title}</Typography>
                <Typography color="textSecondary" className='mb-2'>{job.location}</Typography>
                <Typography variant="body2">{job.description}</Typography>
                <Button variant="contained" color="primary" className='mt-3'>
                    View Details
                </Button>
            </CardContent>
        </Card>
    );
};

export default JobCard;
