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

/* Internal Component Imports */
import Link from '@components/Link';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

async function ConvertDate(date) {
    let FinalD = await dayjs(date).format('YYYY-MM-DD');

    return FinalD;
}


const ResignForm = ({ applicationDeteils }) => {
    const router = useRouter();

    const initialData = {
        fullName: applicationDeteils.firstname + ' ' + applicationDeteils.lastname || '',
        employeeCode: applicationDeteils.employee_id || '',
        designation: applicationDeteils.job_title || '',
        department: applicationDeteils.department || '',
        lastWorkingDay: dayjs(applicationDeteils.last_working_day).format('YYYY-MM-DD') || '',
        status: applicationDeteils.status || '',
        resignCause: applicationDeteils.resignCause || '',
        accesser: '',
        permission: '',
        reason: ''
    };

    console.log(initialData);



    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [permission, setPermission] = React.useState('');
    const [reason, setReason] = React.useState('');

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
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
                                    RESIGNATION DETAILS
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>
                <form onSubmit="">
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

                        </Grid>

                        {/* Submit Button */}

                    </Grid>

                    <Grid item xs={12} className="flex justify-end align-middle">
                        <Button variant='contained' sx={{ backgroundColor: "#1568B6", marginTop: 2, paddingLeft: 5, marginLeft: 5, }}>
                            <Link href={`/hr/approved-resignations`}>Back</Link>
                        </Button>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
