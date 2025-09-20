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
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

import axios from 'axios';
import dayjs from 'dayjs';
import Autocomplete from '@mui/material/Autocomplete';

import InputAdornment from '@mui/material/InputAdornment'

import Loader from '@/components/loder'
import StepperComponent from '@components/stepper/stepper'

/* Internal Component Imports */
import Link from '@components/Link';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});


const ResignForm = ({ applicationDeteils, accesser, accesserType }) => {
    const router = useRouter();



    const initialData = {
        fullName: applicationDeteils.firstname + ' ' + applicationDeteils.lastname || '',
        employeeCode: applicationDeteils.employee_id || '',
        designation: applicationDeteils.job_title || '',
        department: applicationDeteils.department || '',
        lastWorkingDay: dayjs(applicationDeteils.last_working_day).format('YYYY-MM-DD') || '',

        // request_release_date: applicationDeteils.request_release_date,

        request_release_date: dayjs(applicationDeteils.request_release_date).format('YYYY-MM-DD') || '',
        status: applicationDeteils.status || '',
        resignCause: applicationDeteils.resignCause || '',
        accesser: '',
        permission: '',
        reason: ''
    };




    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [permission, setPermission] = useState('');
    const [reason, setReason] = React.useState('');

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const validateForm = () => {
        const newErrors = {};

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.';
        }

        // Conditional validation
        if (formData.permission === 1 && !formData.accesser) { // Approved
            newErrors.accesser = 'Accesser is required when permission is approved.';
        }

        if (formData.permission === 2 && !formData.reason.trim()) { // Rejected
            newErrors.reason = 'Reason is required when permission is rejected.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (accesserType === 'RU' || accesserType === 'BHR') {
            if (!validateForm()) return;
        }

        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            const tokenData = localStorage.getItem('tokenData')
            const parsedData = JSON.parse(tokenData);
            let userID = parsedData.username;

            setLoading(true);

            const updatedFormData = {
                ...formData,
                reg_id: applicationDeteils.reg_id,
                loginUser: userID,
                accesserType: accesserType,
            }



            const response = await axios.post('/api/self-service/resignation/approval/approve-resignation', updatedFormData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
                router.push(`/self-service/resignation-approval`)
            } else {
                setFromErrorMessage(response.data.error);
            }

        } catch (error) {
            
            (error);
            setFromErrorMessage('Unable to save data');
        } finally {
            setLoading(false); // Set loading to false after data fetch
        }
    };


    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    const handlePermissionChange = (event) => {
        const SelectedPermission = event.target.value;

        setPermission(SelectedPermission);
        setFormData({ ...formData, permission: SelectedPermission });

    };

    let steps = []
    let validationRules = []



    if (applicationDeteils.status == 4) {
        steps = ['Approval Request Sent', 'Withdraw Request']
        validationRules = [1, 1] // Step 2 is invalid (for example)
    } else {
        steps = ['Approval Request Sent', 'Dept. Head Approval', 'HR Approval', 'CEO Approval']
        validationRules = [1, applicationDeteils.ru_approve, applicationDeteils.hr_approve, applicationDeteils.ceo_approve] // Step 2 is invalid (for example)
    }



    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box sx={{ width: '100%' }} className='my-5 '>
                    <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                        Resign Form - Approval Status
                    </Typography>
                    <Box className='mt-6'>
                        <StepperComponent
                            steps={steps}
                            initialActiveStep={0}
                            validationRules={validationRules} // Pass rules as a prop
                            failedSteps={[0]}
                        />
                    </Box>
                </Box>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    RESIGNATION DETAILS
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2} className='p-6 max-is-[1024px] border rounded m-5'>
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
                                    readOnly: accesserType !== 'HR',
                                }}
                                InputLabelProps={{ shrink: true }} />
                        </Grid>

                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Request Release Date</FormLabel>
                            <TextField
                                className='mt-3'

                                name="from"
                                type="date"
                                value={formData.request_release_date}
                                onChange={e => handleFormChange('request_release_date', e.target.value)}
                                fullWidth
                                error={!!errors.request_release_date} // Highlight input if error exists
                                helperText={errors.request_release_date} // Display error message below input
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

                    </Grid>
                    <Grid container spacing={2} className='p-6 border rounded m-5'>
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }} className='mb-3 '>Permission Status</FormLabel>
                            <FormControl fullWidth className='mt-3'>
                                <InputLabel id="permission-label">Permission Status</InputLabel>
                                <Select
                                    labelId="permission-label"
                                    id="demo-simple-select"
                                    value={permission}
                                    label="Permission Status"
                                    onChange={handlePermissionChange}
                                    required
                                >
                                    <MenuItem value={1}>Approved</MenuItem>
                                    <MenuItem value={2}>Rejected</MenuItem>
                                </Select>
                            </FormControl>
                            {(permission === 1 && (accesserType === 'RU' || accesserType === 'HR')) && (
                                <Autocomplete
                                    required
                                    disableCloseOnSelect
                                    id="combo-box-demo"
                                    options={accesser}
                                    getOptionLabel={(option) => option.label}
                                    error={!!errors.hr_head_approve} // Highlight input if error exists
                                    helperText={errors.hr_head_approve}
                                    onChange={(event, newValue) => handleFormChange('accesser', newValue?.id || '')}
                                    value={accesser.find((accesser) => accesser.id === formData.accesser) || null}
                                    renderInput={(params) => <TextField {...params} label="Request foroward to" error={!!errors.accesser}
                                        helperText={errors.accesser} />}
                                    className='mt-2'
                                />
                            )}
                            {permission === 2 && (
                                <TextField
                                    id="outlined-basic"
                                    label="Rejection Reason"
                                    variant="outlined"
                                    value={formData.reason}
                                    onChange={e => handleFormChange('reason', e.target.value)}
                                    fullWidth
                                    className='mt-5'
                                    multiline
                                    rows={4}
                                    error={!!errors.reason}
                                    helperText={errors.reason}
                                />
                            )}
                        </Grid>
                    </Grid>
                    <Grid item xs={12} className="flex justify-end align-middle">
                        <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                            Update Application
                        </Button>
                        <Button variant='contained' sx={{ backgroundColor: "#1568B6", marginTop: 2, paddingLeft: 5, marginLeft: 5, }}>
                            <Link href={`/self-service/resignation-approval`}>Back</Link>
                        </Button>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
