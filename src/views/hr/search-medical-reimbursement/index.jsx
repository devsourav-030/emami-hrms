'use client';
import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import PropTypes from 'prop-types';
import {
    Box,
    Button,
    Card,
    CardContent,
    FormLabel,
    Grid,
    Typography,
} from '@mui/material';
import dayjs from 'dayjs';

import axios from 'axios';

import Loader from '@components/loder';

import { encode } from '@configs/encryption';
import DynamicDatePicker from '@/components/date-picker/datePicker';


//import MedicalReimbursementPage from '@/app/(dashboard)/self-service/medical-reimbursement/search-list-medical-reimbursement/page';

import MedicalReimbursementPage from '@/views/hr/medical-reimbursement/index';

const formatDate = (date) => {
    if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
        return date; // Already in correct format
    } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
        return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
    } else {
        return null; // Handle invalid dates gracefully
    }
};


export default function MedicalReimbursementTable() {
    const [formData, setFormData] = useState({
        fromDate: '',
        toDate: '',
    });

    const [errors, setErrors] = useState({});
    const [username, setUsername] = useState('');
    const [showResults, setShowResults] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'));

        if (token?.username) setUsername(token.username);
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fromDate) newErrors.fromDate = 'From Date is required';
        if (!formData.toDate) newErrors.toDate = 'To Date is required';
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (event) => {
        event.preventDefault();

        if (validateForm()) {
            try {
                setLoading(true);

                const formattedFromDate = formatDate(formData.fromDate);
                const formattedToDate = formatDate(formData.toDate);

                console.log('Formatted From Date:', formattedFromDate);
                console.log('Formatted To Date:', formattedToDate);

                const response = await axios.post('/api/hr/medical-reimbursement/search/', {
                    start_date: formattedFromDate,
                    end_date: formattedToDate,
                });


                //console.log(response.data)
                const mappedData = Array.isArray(response.data)
                    ? response.data.map((item) => ({
                        id: item.mid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        amount: item.total_bill_amount,
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: item.status_name,
                        approva_year: item.approva_year,
                    }))
                    : [];

                setRows(mappedData); // Set rows after mapping the data

            } catch (error) {
                console.error('Error fetching medical reimbursement data:', error);
            } finally {
                setLoading(false);
            }


            setShowResults(true);
        }
    };

    if (loading) {
        return <Loader />
    }

    return (
        <Box sx={{ width: '100%' }}>
            <Card>
                <CardContent className="P-6 m-8">
                    <form style={{ width: '100%', margin: 'auto' }} onSubmit={handleSearch}>
                        <Grid container spacing={5}>
                            <Grid item md={12} xs={12} sm={12}>
                                <Typography component="h3" color="primary" className="font-semibold text-2xl">
                                    Search Medical Reimbursement
                                </Typography>
                            </Grid>
                            <Grid item md={6} xs={12} sm={12} className="pb-3">
                                <Box className="mb-3">
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }} className="text-lg">
                                        From Date
                                    </FormLabel>
                                </Box>
                                <DynamicDatePicker
                                    name="fromDate"
                                    label="From Date"
                                    value={formData.fromDate || ''}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.fromDate && <Typography color="error">{errors.fromDate}</Typography>}
                            </Grid>
                            <Grid item md={6} xs={12} sm={12} className="pb-3">
                                <Box className="mb-3">
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }} className="text-lg">
                                        To Date
                                    </FormLabel>
                                </Box>
                                <DynamicDatePicker
                                    name="toDate"
                                    label="To Date"
                                    value={formData.toDate || ''}
                                    onChange={handleChange}
                                    required
                                />
                                {errors.toDate && <Typography color="error">{errors.toDate}</Typography>}
                            </Grid>
                        </Grid>
                        <Box className="flex justify-center align-middle">
                            <Button
                                variant="contained"
                                className="mt-3"
                                type="submit"
                                disabled={!formData.fromDate || !formData.toDate}
                            >
                                Search
                            </Button>
                        </Box>
                    </form>
                </CardContent>
            </Card>

            {/* Render MedicalReimbursementPage dynamically */}
            {showResults && (
                <MedicalReimbursementPage
                    rows={rows}
                    fromDate={dayjs(formData.fromDate).format('YYYY-MM-DD')}
                    toDate={dayjs(formData.toDate).format('YYYY-MM-DD')}
                    username={encode(username)}
                />
            )}
        </Box>
    );
}
