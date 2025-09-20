'use client'

// React Imports
import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation'

import Link from 'next/link'

import axios from 'axios';

// Next Imports


// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

import FileUploadButton from '@/components/file-upload-button/FileUploadButton';

import Loader from '@/components/loder'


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


const RecruitmentOpeningsForm = ({ mode }) => {
    const router = useRouter();
    const [jobid, setJobid] = useState(0);

    const initDatas = {
        empid: 0,
        firstName: '',
        lastName: '',
        emailAddress: '',
        phoneNo: '',
        designation: '',
        totalExperiance: '',
        skillSet: '',
        uploadedCvFile: '',
    };

    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');

    useEffect(() => {
        setJobid(mode.id);

    }, [mode.id]);

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };


    const handleFileChange = async (event) => {
        const files = event.target.files;

        setErrorMessage('');
        setSuccessMessage('');

        if (files && files.length !== 0) {
            const selectedFile = files[0];

            if (selectedFile.type !== 'application/pdf') {
                setErrorMessage('Only PDF files are allowed');
                setSuccessMessage('');

                return;
            }

            const fileSizeInMB = selectedFile.size / (1024 * 1024);

            if (fileSizeInMB > 1) {
                setErrorMessage('File size exceeds 1 MB');

                return;
            }

            const ResumeFormData = new FormData();

            ResumeFormData.append('resume', selectedFile);

            try {
                // Send file to the API
                const response = await axios.post('/api/cv-upload', ResumeFormData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    handleFormChange('uploadedCvFile', response.data.fileName);
                    setSuccessMessage(response.data.message);
                } else {
                    setErrorMessage('File upload failed');
                }
            } catch (error) {
                console.error(error);
                setErrorMessage('Unable to upload file');
            }



        }


    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required';
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required';
        }

        if (!formData.emailAddress) {
            newErrors.emailAddress = 'Email is required';
        } else if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(formData.emailAddress)) {
            newErrors.emailAddress = 'Please enter a valid email';
        }

        if (!formData.phoneNo) {
            newErrors.phoneNo = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNo)) {
            newErrors.phoneNo = 'Please enter a 10-digit phone number';
        }

        if (!formData.skillSet.trim()) {
            newErrors.skillSet = 'SkillSet is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        const updatedFormData = { ...formData, reqid: jobid, isinternal: 0 };


        setErrorMessage('')
        setSuccessMessage('')
        setFromErrorMessage('')
        setFormSuccessMessage('')

        if (!updatedFormData.uploadedCvFile) {
            setErrorMessage('CV Not Uploded');

            return;
        }

        try {
            const response = await axios.post('/api/jobs/save-job-apply', updatedFormData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initDatas);  // Reset form to initial values
                setErrors({});
                setErrorMessage('');
                setSuccessMessage('');
            } else {
                setFromErrorMessage(response.data.error);
            }


            // router.push('/job');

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
        <Card sx={{ width: '100%', maxWidth: 767 }} className='m-auto lg:px-5 lg:py-5 sm:px-2 sm:py-5'>
            <Box sx={{ width: '100%' }} >
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-2'>Job Application Form</Typography>
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>
            </Box>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label='First Name'
                                placeholder='Enter Your First Name'
                                value={formData.firstName}
                                required
                                onChange={e => handleFormChange('firstName', e.target.value)}
                                error={!!errors.firstName} // Highlight input if error exists
                                helperText={errors.firstName} // Display error message below input
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label='Last Name'
                                placeholder='Enter Your Last Name'
                                required
                                value={formData.lastName}
                                onChange={e => handleFormChange('lastName', e.target.value)}
                                error={!!errors.lastName} // Highlight input if error exists
                                helperText={errors.lastName} // Display error message below input
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                type='email'
                                label='Email'
                                placeholder='Enter Your Email'
                                required
                                value={formData.emailAddress}
                                onChange={e => handleFormChange('emailAddress', e.target.value)}
                                error={!!errors.emailAddress} // Highlight input if error exists
                                helperText={errors.emailAddress} // Display error message below input
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-mail-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label='Phone No.'
                                placeholder='Enter Your Mobile'
                                value={formData.phoneNo}
                                required
                                onChange={e => handleFormChange('phoneNo', e.target.value)}
                                error={!!errors.phoneNo} // Highlight input if error exists
                                helperText={errors.phoneNo} // Display error message below input
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-phone-fill' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                rows={4}
                                multiline
                                required
                                label='Skillset'
                                placeholder='Describe Your Skillset'
                                value={formData.skillSet}
                                onChange={e => handleFormChange('skillSet', e.target.value)}
                                error={!!errors.skillSet} // Highlight input if error exists
                                helperText={errors.skillSet} // Display error message below input
                                sx={{ '& .MuiOutlinedInput-root': { alignItems: 'baseline' } }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-message-2-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Button
                                component="label"
                                role={undefined}
                                variant="contained"
                                required
                                tabIndex={-1}
                                startIcon={<i className='ri-upload-cloud-2-line' />}
                            >
                                Upload files
                                <VisuallyHiddenInput
                                    type="file"
                                    onChange={handleFileChange}
                                    multiple
                                />
                            </Button>
                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{errormessage}</Typography>
                            <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{successmessage}</Typography>
                        </Grid>

                    </Grid>

                    <Box className='flex justify-end'>
                        {/* Hidden input for storing the uploaded file name */}
                        <input
                            type='hidden'
                            name='uploadedCvFile'
                            value={formData.uploadedCvFile} // Bind to formData.uploadedCvFile
                        />
                        <Button type="submit" variant='contained' className='mt-4'> Submit Application </Button>
                        <Link href={`/jobs/${jobid}`} >
                            <Button variant='outlined' type='submit' className='mt-4 ms-4'>
                                Back
                            </Button>
                        </Link>
                    </Box>
                </form>
            </CardContent>
        </Card >

    )
}

export default RecruitmentOpeningsForm
