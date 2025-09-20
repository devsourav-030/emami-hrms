'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

/* MUI Imports */
import { useRouter } from 'next/navigation'

import dynamic from 'next/dynamic';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';

import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@/components/loder'

/* Internal Component Imports */
import Link from '@components/Link';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const lastWorkingDayFinder = (noticePriod) => {
    const today = dayjs();
    const ninetyDaysLater = today.add(noticePriod, 'day');

    // Format the date as desired (e.g., YYYY-MM-DD)
    return ninetyDaysLater.format('YYYY-MM-DD');
}


const ResignForm = ({ applicantDeteils, deprHeadDeteils }) => {
    const initialData = {
        fullName: applicantDeteils.firstname + ' ' + applicantDeteils.lastname,
        employeeCode: applicantDeteils.emp_sap_id || '',
        department: applicantDeteils.department || '',
        designation: applicantDeteils.job_title || '',
        lastWorkingDay: lastWorkingDayFinder(applicantDeteils.resignation_days) || '',
        resignCause: '',
        reportUser: applicantDeteils.reporting_sap_employee_id || 0,
        userHrHead: applicantDeteils.hr_head || 0,
        userDepartmentHead: deprHeadDeteils.reporting_sap_employee_id || 0,
    };

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const validateForm = () => {
        const newErrors = {};


        if (!formData.lastWorkingDay.trim()) {
            newErrors.lastWorkingDay = 'Last Working Date is required';
        }

        if (!formData.resignCause.trim()) {
            newErrors.resignCause = 'Resignation Cause is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            setLoading(true);
            const response = await axios.post('/api/self-service/resignation/save-resignation', formData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
            } else {
                setFromErrorMessage(response.data.error);
            }

        } catch (error) {
            console.log(error);
            setFromErrorMessage('Unable to save data');
        } finally {
            setLoading(false); // Set loading to false after data fetch
        }
    };

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    RESIGNATION
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
                        {/* Name and Employee Code */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.fullName}
                                placeholder='Enter Name'
                                onChange={e => handleFormChange('fullName', e.target.value)}
                                className='mt-3'
                                error={!!errors.fullName} // Highlight input if error exists
                                helperText={errors.fullName} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.employeeCode}
                                placeholder='Enter Employee Code'
                                onChange={e => handleFormChange('employeeCode', e.target.value)}
                                className='mt-3'
                                error={!!errors.employeeCode} // Highlight input if error exists
                                helperText={errors.employeeCode} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>

                        {/* Department and Section */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.department}
                                placeholder='Enter Designation'
                                onChange={e => handleFormChange('department', e.target.value)}
                                className='mt-3'
                                error={!!errors.department} // Highlight input if error exists
                                helperText={errors.department} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />

                        </Grid>

                        {/* Designation and Contact Details */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.designation}
                                placeholder='Enter Designation'
                                onChange={e => handleFormChange('designation', e.target.value)}
                                className='mt-3'
                                error={!!errors.designation} // Highlight input if error exists
                                helperText={errors.designation} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>


                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working Date</FormLabel>
                            <TextField
                                className='mt-3'

                                name="from"
                                type="date"
                                value={formData.lastWorkingDay}
                                onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                fullWidth
                                error={!!errors.lastWorkingDay} // Highlight input if error exists
                                helperText={errors.lastWorkingDay} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                                InputLabelProps={{ shrink: true }} />
                        </Grid>


                        {/* Description of Concern */}
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Resignation Cause</FormLabel>
                            <TinyMceEditor
                                value={formData.resignCause} // Editor content

                                init={{
                                    menubar: false,
                                    plugins: [
                                        'advlist',
                                        'anchor',
                                        'autolink',
                                        'link',
                                        'lists',
                                        'searchreplace',
                                        'table',
                                        'wordcount',
                                        'code',
                                        'directionality'

                                    ],
                                    toolbar:
                                        'undo redo | blocks | ' +
                                        'bold italic underline forecolor | alignleft aligncenter ' +
                                        'alignright alignjustify | bullist numlist outdent indent | ' +
                                        'code directionality media table preview image emoticons',
                                    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                                }}
                                onEditorChange={content => handleFormChange('resignCause', content)}

                            />
                            {errors.resignCause && (
                                <Typography sx={{ color: 'red', fontSize: '0.875rem', marginTop: 1 }}>
                                    {errors.resignCause}
                                </Typography>
                            )}
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12} className="flex justify-end align-middle">
                            <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                Save Application
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
