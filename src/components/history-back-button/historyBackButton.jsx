'use client'

import React from 'react';
import Button from '@mui/material/Button';

const HistoryBackButton = () => {
    const handleBack = () => {
        window.history.back(); // Native browser API
    };

    return (
        <Button 
            variant="contained" 
            //color="primary" 
            startIcon={<i className="ri-arrow-left-circle-line text-lg"  />}             
            onClick={handleBack}
            className='bg-gradient-to-tl from-purple-800 to-primary'
        >
            Go Back
        </Button>
    );
};

export default HistoryBackButton;
