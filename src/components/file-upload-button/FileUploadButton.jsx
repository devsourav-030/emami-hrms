"use client"

// React Imports
import React from 'react';

import { Button, Box, InputBase, Typography } from '@mui/material';

// Visually hidden input component
const VisuallyHiddenInput = (props) => (
    <InputBase
        {...props}
        type="file"
        sx={{ display: 'none' }}
    />
);

// File upload button component
const FileUploadButton = () => {
    const handleFileChange = (event) => {
        const files = event.target.files;

        console.log(files);

    };

    return (
        <Box
            sx={{ paddingX: '60px', paddingY: '30px', width: '80%' }}
            className='flex flex-col items-center rounded-xl bg-slate-100'
        >
            <Typography component='h4' className='text-center font-bold pb-3 text-lg'>
                Upload Your File Here
            </Typography>
            <Button
                component="label"
                variant="contained"
                startIcon={<i className='ri-upload-cloud-2-line' />}
                role={undefined}
                tabIndex={-1}
            >
                Upload files
                <VisuallyHiddenInput
                    onChange={handleFileChange}
                    multiple
                />
            </Button>
        </Box>
    );
};

export default FileUploadButton;
