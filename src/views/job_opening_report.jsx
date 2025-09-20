import React, { useState } from 'react'

import Link from 'next/link'

import axios from 'axios';
import dayjs from 'dayjs';
import { TextField, Button, Grid, FormLabel, Card, CardContent, Typography, Box } from '@mui/material'

import * as XLSX from 'xlsx';

import DynamicDatePicker from '@/components/date-picker/datePicker'
import Loader from '@/components/loder'

const mapRequisitionStatus = (status) => {
    switch (status) {
        case 0:
            return 'New';
        case 1:
            return 'Approved';
        case 2:
            return 'Closed';
        case 3:
            return 'Rejected';
        default:
            return 'Unknown';
    }
};

const DemoForm = () => {
    const initialData = {
        fromDate: '',
        toDate: '',


    };




    const today = new Date().toISOString().split('T')[0]
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [errerMessage, setErrorMessage] = useState('');



    const handleSubmit = async (e) => {
        e.preventDefault()
      

        try {
            const formattedData = {
                fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
                toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD')
            };

            setLoading(true);

            const response = await axios.post('/api/hr/job-opening-report', formattedData);

            if (response.status === 200 && response.data.length > 0) {
                generateExcel(response.data);
            } else {
                setErrorMessage('No data found for the selected date range.');
            }

        } catch (error) {
            console.log(error);
            setFromErrorMessage('Unable to save data');
        } finally {
            setLoading(false); // Set loading to false after data fetch
        }
    }



    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });

        // setErrors({ ...errors, [field]: '' });
    };


    const generateExcel = (data) => {
        // Define the columns you want in the Excel file
        const columns = [
            { header: 'ID', key: 'id' },
            { header: 'Job Title', key: 'job_title' },
            { header: 'Business Unit', key: 'bunit_name' },
            { header: 'Category', key: 'category' },
            { header: 'Department', key: 'department_name' },
            { header: 'Section', key: 'section_name' },
            { header: 'Job Position', key: 'job_position' },
            { header: 'Hiring Mode', key: 'hiringMode' },
            { header: 'Repace Of', key: 'repace_of' },
            { header: 'Resign Date', key: 'resign_date' },
            { header: 'Last Working Date', key: 'last_working_date' },
            { header: 'Vacancy No', key: 'vacancyno' },
            { header: 'No of Vacancies', key: 'no_of_vacancy' },
            { header: 'Filled Positions', key: 'filled_positions' },
            { header: 'Status', key: 'status' }
        ];

        // Create a new workbook and worksheet
        const workbook = XLSX.utils.book_new();
        const worksheetData = [columns.map((col) => col.header)];

        // Populate the worksheet with data
        data.forEach((item) => {
            worksheetData.push(
                columns.map((col) => {
                    if (col.key === 'resign_date' || col.key === 'last_working_date') {
                        // Check if job_position is 'new', if so, return blank, else format date
                        return item.job_position === 'new'
                            ? ''
                            : dayjs(item[col.key]).isValid()
                                ? dayjs(item[col.key]).format('DD-MM-YYYY')
                                : '';
                    }

                    if (col.key === 'status') {
                        return mapRequisitionStatus(item[col.key]);
                    }


                    return item[col.key] || '';
                })
            );
        });

        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Job Openings');

        // Generate Excel file and trigger download
        XLSX.writeFile(workbook, 'Job_Openings_Report.xlsx');
    };

    return (
        <Card>
            <CardContent className='P-6 m-8'>
                <form onSubmit={handleSubmit} style={{ width: '100%', margin: 'auto' }}>
                    <Grid container spacing={5}>
                        <Grid item md={12} xs={12} sm={12}>
                            <Typography component='h3' color='primary' className='font-semibold text-2xl'>
                                Heading
                            </Typography>
                        </Grid>
                        <Grid item md={6} xs={12} sm={12} className='pb-3'>
                            <Box className='mb-3'>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                                    From Date
                                </FormLabel>
                            </Box>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.fromDate}
                                    name='fromDate'
                                    value={formData.fromDate || ""}
                                    inputProps={{ required: true, }}
                                    onChange={e => handleFormChange('fromDate', e.target.value)}
                                />

                            </Box>
                        </Grid>
                        <Grid item md={6} xs={12} sm={12} className='pb-3'>
                            <Box className='mb-3'>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                                    To Date
                                </FormLabel>
                            </Box>

                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.toDate}
                                    name='toDate'
                                    value={formData.toDate || ""}
                                    inputProps={{ required: true, }}
                                    onChange={e => handleFormChange('toDate', e.target.value)}
                                />

                            </Box>
                        </Grid>
                    </Grid>
                    <Box className='flex justify-end align-middle'>
                        <Button variant='contained' className='mt-3' type='submit'>
                            Submit
                        </Button>

                    </Box>
                </form>
            </CardContent>
        </Card>
    )
}

export default DemoForm
