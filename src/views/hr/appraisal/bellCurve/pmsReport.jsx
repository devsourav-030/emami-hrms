
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import dayjs from 'dayjs';
import { TextField, Button, Grid, FormLabel, Card, CardContent, Typography, Box, Autocomplete } from '@mui/material';
import * as XLSX from 'xlsx';

import DynamicDatePicker from '@/components/date-picker/datePicker';
import Loader from '@/components/loder';
import Alert from '@mui/material/Alert';

const ReportForm = ({ FromTitle, handleSubmit, alert }) => {

    const initialData = {
        fromDate: '',
        toDate: '',
        branch: '',
    };

    const today = new Date().toISOString().split('T')[0];
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [branch, setBranch] = useState([]);



    useEffect(() => {
        // Fetch branch data from API
        const fetchBranches = async () => {
            try {
                const response = await axios.get('/api/branch-list'); // Adjust the API URL as needed
                const branches = response.data;

                // Map the response to the format expected by Autocomplete (label: 'Branch Name')
                const formattedBranches = branches.map(branch => ({
                    label: branch.bunit_name,
                    id: branch.bid
                }));

                setBranch(formattedBranches);  // Set the response to the `branch` state
            } catch (error) {
                console.error('Error fetching branch list:', error);
            }
        };


        fetchBranches();
    }, []);


    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        // Optionally clear field-specific errors:
        // setErrors({ ...errors, [field]: '' });
    };
    const validateForm = () => {
        const newErrors = {};

        if (!formData.branch) newErrors.branch = 'Branch is required';
        if (!formData.fromDate) newErrors.fromDate = 'From Date is required';
        if (!formData.toDate) newErrors.toDate = 'To Date is required';


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSend = (e) => {
        e.preventDefault();
        if (validateForm())
            handleSubmit(formData, e);
    };

    return (
        <Card>
            <CardContent className='P-6 m-8'>
                <form onSubmit={handleSend} style={{ width: '100%', margin: 'auto' }}>
                    <Grid container spacing={5}>
                        <Grid item md={12} xs={12} sm={12}>
                            <Typography component='h3' color='primary' className='font-semibold text-2xl'>
                                {FromTitle == '' ? FromTitle : 'PMS Report Form'}   
                            </Typography>
                        </Grid>
                        {alert && <Grid item md={12} xs={12} sm={12}>{alert}</Grid>}
                        <Grid item md={4} xs={12} sm={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Branch </FormLabel>
                            <Autocomplete
                                disableCloseOnSelect
                                options={branch}
                                getOptionLabel={(option) => option.label}
                                onChange={(event, newValue) => handleFormChange('branch', newValue?.id || '')}
                                value={branch.find((b) => b.id === formData.branch) || null}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Branch"
                                        error={!!errors.branch}
                                        helperText={errors.branch}
                                    />
                                )}
                                className='mt-3'
                            />
                        </Grid>
                        <Grid item md={4} xs={12} sm={12} className='pb-3'>
                            <Box className='mb-3'>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                                    Select Financial Year
                                </FormLabel>
                            </Box>
                            <Box className='mt-3'>
                                <TextField
                                    select
                                    //label="Financial Year"
                                    value={formData.fromDate}
                                    onChange={e => handleFormChange('fromDate', e.target.value)}
                                    fullWidth
                                    error={!!errors.fromDate}
                                    helperText={errors.fromDate}
                                    SelectProps={{
                                        native: true,
                                    }}
                                >
                                    <option value="">Select Financial Year</option>
                                    {generateFinancialYears().map((year) => (
                                        <option key={year.value} value={year.value}>
                                            {year.label}
                                        </option>
                                    ))}
                                </TextField>
                            </Box>
                        </Grid>
                    </Grid>
                    <Box className='flex justify-end align-middle'>
                        <Button variant='contained' className='mt-3' type='submit'>
                            Submit
                        </Button>
                    </Box>
                    {loading && <Loader />}
                </form>
            </CardContent>
        </Card>
    );

    // Helper function to generate financial year options
    function generateFinancialYears() {
        const years = [];
        const currentYear = new Date().getFullYear();
        for (let i = 0; i < 10; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;
            years.push({
                value: `${startYear}-04-01`,
                label: `${startYear}-${endYear}`,
            });
        }
        return years;
    }
};

export default ReportForm;
