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
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs';
import { styled } from '@mui/material/styles';


import Loader from '@/components/loder'
import DynamicDatePicker from '@/components/date-picker/datePicker'
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const today = dayjs(); // Current date
const minDate = today.format('YYYY-MM-DD'); // Today

const lastWorkingDayFinder = (noticePeriod, givenDate) => {

    const startDate = dayjs(givenDate);
    const calculatedDate = startDate.add(noticePeriod, 'day');

    return calculatedDate.format("DD-MM-YYYY");
};


const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});


const ResignForm = ({ applicationDeteils, resignationFiles, approvalHistory }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const filePath = `/upload/resignation_docs/`


    const initialData = {
        fullName: applicationDeteils[0].prefix + ' ' + applicationDeteils[0].firstname + ' ' + applicationDeteils[0].lastname,
        employee_id: applicationDeteils[0].emp_sap_id || '',
        department: applicationDeteils[0].department || '',
        designation: applicationDeteils[0].job_title || '',
        lastWorkingDay: dayjs(applicationDeteils[0].last_working_day).format("DD-MM-YYYY") || '',
        requestReleaseDate: dayjs(applicationDeteils[0].request_release_date).format("DD-MM-YYYY") || '',
        resignCause: applicationDeteils[0].resignCause,
        resign_file: '',
        reg_id: applicationDeteils[0].reg_id,


        permission: '',
        reason: '',
    };

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errormessageform, setErrorMessageForm] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [currentTab, setCurrentTab] = React.useState(0);
    const [permission, setPermission] = useState('')

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }


    const validateForm = () => {
        const newErrors = {}

        if (!formData.lastWorkingDay.trim()) {
            newErrors.lastWorkingDay = 'Last Working Date is required';
        }

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 3 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is rejected.'
        }

        if (formData.permission === 5 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is review.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            const updatedFormData = {
                ...formData,
                requestReleaseDate: dayjs(formData.requestReleaseDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
                lastWorkingDay: dayjs(formData.lastWorkingDay, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            };



            setLoading(true);
            const response = await axios.post('/api/self-service/resignation/approval/approve-reject', updatedFormData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
                window.location.reload();
            } else {
                setFromErrorMessage(response.data.error);
            }

        } catch (error) {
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
                <Box sx={{ width: '100%' }} className='my-2 '>
                    <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                        Typography - Approval Status
                    </Typography>
                    <Box className='mt-6'>
                        <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                    </Box>
                </Box>
                <Divider variant='middle' className='my-8' />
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
                                value={formData.employee_id}
                                placeholder='Enter Employee Code'
                                onChange={e => handleFormChange('employee_id', e.target.value)}
                                className='mt-3'
                                error={!!errors.employee_id} // Highlight input if error exists
                                helperText={errors.employee_id} // Display error message below input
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
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working Date </FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.lastWorkingDay}
                                    name='lastWorkingDay'
                                    value={formData.lastWorkingDay || ""}
                                    inputProps={{ readOnly: true, }}
                                    onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                />

                            </Box>

                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Request Release Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.requestReleaseDate}
                                    minDays="0"
                                    maxDays={applicationDeteils[0].resignation_days || "1"}

                                    //value={formData.requestReleaseDate || ""}
                                    onChange={e => handleFormChange('requestReleaseDate', e.target.value)}

                                    // inputLabelProps={{ shrink: true }}
                                    inputProps={{
                                        readOnly: true
                                    }}
                                />
                            </Box>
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
                        {resignationFiles.length > 0 && (
                            <Grid item xs={12}>
                                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                    Previously Uploaded Files
                                </Typography>

                                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                    {resignationFiles.map((file, index) => (
                                        <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                            <a href={`${filePath}${file.upload_file_name}`} download>
                                                <Button
                                                    component="label"
                                                    role={undefined}
                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className="ri-file-download-line" />}
                                                >
                                                    {file.upload_file_name} {/* Show file name on button */}
                                                </Button>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </Grid>
                        )}

                        {/* Submit Button */}

                        <Grid item md={12} sm={12} xs={12} >
                            <PermissionTab approvalHistory={approvalHistory} />

                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
