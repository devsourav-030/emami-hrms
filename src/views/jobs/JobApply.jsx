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
import { TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { styled } from '@mui/material/styles';

import dayjs from 'dayjs';

import DynamicDatePicker from '@/components/date-picker/datePicker'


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


const RecruitmentOpeningsForm = ({ openingID }) => {
    const [jobid, setJobid] = useState(0);

    const initDatas = {
        employee_id: 0,
        job_req_id: openingID,
        prefix: '',
        firstname: '',
        lastname: '',
        date_of_birth: '',
        email: '',
        mobile: '',
        pan: '',
        aadhaar: '',
        permanent_address: '',
        present_address: '',
        total_experiance: '',
        current_ctc: '',
        current_company_experiance: '',
        qualification: '',
        source: '',
        othersource: '',
        skill_set: '',
        cv_file: ''
    };

    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');

    useEffect(() => {
        setJobid(openingID);

    }, [openingID]);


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
            ResumeFormData.append('jobid', openingID);



            try {
                // Send file to the API
                const response = await axios.post('/api/cv-upload', ResumeFormData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    handleFormChange('cv_file', response.data.fileName);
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

        if (!formData.prefix.trim()) {
            newErrors.prefix = 'Title is required';
        }

        if (!formData.firstname.trim()) {
            newErrors.firstname = 'First name is required';
        }

        if (!formData.lastname.trim()) {
            newErrors.lastname = 'Last name is required';
        }

        if (!formData.date_of_birth) {
            newErrors.date_of_birth = 'Date of birth is required';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.mobile) {
            newErrors.mobile = 'Mobile number is required';
        } else if (!/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Please enter a 10-digit mobile number';
        }

        if (!formData.pan.trim()) {
            newErrors.pan = 'PAN is required';
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pan)) {
            newErrors.pan = 'Please enter a valid PAN number';
        }

        if (!formData.aadhaar.trim()) {
            newErrors.aadhaar = 'Aadhaar number is required';
        } else if (!/^\d{12}$/.test(formData.aadhaar)) {
            newErrors.aadhaar = 'Please enter a 12-digit Aadhaar number';
        }

        if (!formData.permanent_address.trim()) {
            newErrors.permanent_address = 'Permanent address is required';
        }

        if (!formData.present_address.trim()) {
            newErrors.present_address = 'Present address is required';
        }

        if (!formData.total_experiance.trim()) {
            newErrors.total_experiance = 'Total experience is required';
        }

        // else if (isNaN(formData.total_experiance) || Number(formData.total_experiance) < 0) {
        //     newErrors.total_experiance = 'Please enter a valid number for experience';
        // }

        if (!formData.current_ctc.trim()) {
            newErrors.current_ctc = 'Current CTC is required';
        }

        // else if (isNaN(formData.current_ctc) || Number(formData.current_ctc) < 0) {
        //     newErrors.current_ctc = 'Please enter a valid number for CTC';
        // }

        if (!formData.current_company_experiance.trim()) {
            newErrors.current_company_experiance = 'Current company experience is required';
        }

        // else if (isNaN(formData.current_company_experiance) || Number(formData.current_company_experiance) < 0) {
        //     newErrors.current_company_experiance = 'Please enter a valid number for experience';
        // }

        if (!formData.qualification.trim()) {
            newErrors.qualification = 'Qualification is required';
        }

        if (!formData.source.trim()) {
            newErrors.source = 'Source is required';
        }

        if (!formData.skill_set.trim()) {
            newErrors.skill_set = 'Skill set is required';
        }

        if (!formData.cv_file) {
            newErrors.cv_file = 'CV file is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setErrorMessage('')
        setSuccessMessage('')
        setFromErrorMessage('')
        setFormSuccessMessage('')

        if (!formData.cv_file) {
            setErrorMessage('CV Not Uploded');

            return;
        }

        try {
            // setLoading(true);
            const updatedFormData = { ...formData, date_of_birth: dayjs(formData.date_of_birth).format("YYYY-MM-DD") };
            const response = await axios.post('/api/recruitment/openings/candidate/save', updatedFormData);

            if (response.status === 200) {
                setLoading(false);
                setFormSuccessMessage("Application saved successfully. We will contact you soon.");
                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);
                setFromErrorMessage(response.data.message);
            } else {
                setFromErrorMessage(response.data.message);
                setLoading(false);
            }


        } catch (error) {
            console.log(error);
            setFromErrorMessage('Unable to save data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader />
    }

    return (
        <Card sx={{ width: '100%', maxWidth: 767 }} className='m-auto lg:px-5 lg:py-5 sm:px-2 sm:py-5'>
            <Box sx={{ width: '100%' }}>
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-2'>
                    Application
                </Typography>
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                    {formErrormessage}
                </Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                    {formSuccessmessage}
                </Typography>
            </Box>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <Grid className='mb-2' container spacing={4}>
                        {/* Prefix Selector */}
                        <Grid className='mb-2' item xs={12} md={2}>
                            <FormControl fullWidth error={!!errors.prefix}>
                                <InputLabel id="title-label">Title</InputLabel>
                                <Select
                                    labelId="title-label"
                                    value={formData.prefix}
                                    label="Title"
                                    onChange={e => handleFormChange('prefix', e.target.value)}
                                >
                                    <MenuItem value="MR">Mr</MenuItem>
                                    <MenuItem value="MRS">Mrs</MenuItem>
                                    <MenuItem value="MISS">Miss</MenuItem>
                                    <MenuItem value="DR">DR</MenuItem>
                                </Select>

                            </FormControl>
                        </Grid>

                        {/* First Name */}
                        <Grid className='mb-2' item xs={12} md={5}>
                            <TextField
                                fullWidth
                                label='First Name'
                                placeholder='Enter Your First Name'
                                value={formData.firstname}
                                required
                                onChange={e => handleFormChange('firstname', e.target.value)}
                                error={!!errors.firstname}
                                helperText={errors.firstname}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        {/* Last Name */}
                        <Grid className='mb-2' item xs={12} md={5}>
                            <TextField
                                fullWidth
                                label='Last Name'
                                placeholder='Enter Your Last Name'
                                required
                                value={formData.lastname}
                                onChange={e => handleFormChange('lastname', e.target.value)}
                                error={!!errors.lastname}
                                helperText={errors.lastname}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        {/* Date of Birth */}
                        <Grid className='mb-2' item xs={12} md={12}>
                            <DynamicDatePicker
                                defaultValue={formData.date_of_birth}
                                label="Date Of Birth"
                                name='date_of_birth'
                                value={formData.date_of_birth || ""}
                                inputProps={{ required: true }}
                                onChange={e => handleFormChange('date_of_birth', e.target.value)}

                                maxDate={0}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        {/* Postal Address */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Permanent Address'
                                placeholder='Enter your Permanent address'
                                value={formData.permanent_address}
                                onChange={e => handleFormChange('permanent_address', e.target.value)}
                                multiline
                                rows={3}
                                error={!!errors.permanent_address}

                                helperText={errors.permanent_address}
                            />
                        </Grid>

                        {/* Permanent Address */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Present Address'
                                placeholder='Enter your Present address'
                                value={formData.present_address}
                                onChange={e => handleFormChange('present_address', e.target.value)}
                                multiline
                                rows={3}
                                error={!!errors.present_address}

                                helperText={errors.present_address}
                            />
                        </Grid>

                        {/* Total Experience */}
                        <Grid className='mb-2' item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label='Total Experience (years)'
                                placeholder='Enter your total experience'
                                value={formData.total_experiance}
                                onChange={e => handleFormChange('total_experiance', e.target.value)}
                                error={!!errors.total_experiance}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-calendar-schedule-line' />
                                        </InputAdornment>
                                    )
                                }}
                                helperText={errors.total_experiance}
                            />
                        </Grid>

                        {/* Present CTC */}
                        <Grid className='mb-2' item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label='Present CTC'
                                placeholder='Enter your current CTC'
                                value={formData.current_ctc}
                                onChange={e => handleFormChange('current_ctc', e.target.value)}
                                error={!!errors.current_ctc}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    )
                                }}
                                helperText={errors.current_ctc}
                            />
                        </Grid>

                        {/* Present Employer Experience */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Present Employer Experience (years)'
                                placeholder='Enter your experience with current employer'
                                value={formData.current_company_experiance}
                                onChange={e => handleFormChange('current_company_experiance', e.target.value)}
                                error={!!errors.current_company_experiance}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-calendar-schedule-line' />
                                        </InputAdornment>
                                    )
                                }}
                                helperText={errors.current_company_experiance}
                            />
                        </Grid>

                        {/* Qualification */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Qualification'
                                placeholder='Enter your qualification'
                                value={formData.qualification}
                                onChange={e => handleFormChange('qualification', e.target.value)}
                                error={!!errors.qualification}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-graduation-cap-line' />
                                        </InputAdornment>
                                    )
                                }}
                                helperText={errors.qualification}
                            />
                        </Grid>

                        {/* Mobile Number */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Mobile No'
                                placeholder='Enter Your Mobile Number'
                                value={formData.mobile}
                                required
                                onChange={e => handleFormChange('mobile', e.target.value)}
                                error={!!errors.mobile}
                                helperText={errors.mobile}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-phone-fill' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        {/* Email */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                type='email'
                                label='Email'
                                placeholder='Enter Your Email'
                                required
                                value={formData.email}
                                onChange={e => handleFormChange('email', e.target.value)}
                                error={!!errors.email}
                                helperText={errors.email}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-mail-line' />
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        {/* Source */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <FormControl fullWidth error={!!errors.source}>
                                <InputLabel id="title-label">source</InputLabel>
                                <Select
                                    labelId="title-label"
                                    value={formData.source}
                                    label="Title"
                                    onChange={e => handleFormChange('source', e.target.value)}
                                >
                                    <MenuItem value="Website">Website</MenuItem>
                                    <MenuItem value="Advertisement">Advertisement</MenuItem>
                                    <MenuItem value="Other">Other</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid className='mb-2' item md={6} xs={12}>
                            {formData.source === "Other" && (
                                <TextField
                                    fullWidth
                                    label="Other Source"
                                    placeholder="How did you hear about us?"
                                    value={formData.othersource}
                                    onChange={e => handleFormChange('othersource', e.target.value)}
                                    error={!!errors.othersource}
                                    helperText={errors.othersource}
                                />
                            )}
                        </Grid>

                        {/* Aadhar No */}
                        <Grid className='mb-2' item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label='Aadhar No'
                                placeholder='Enter Aadhar No'
                                value={formData.aadhaar}
                                onChange={e => {
                                    const value = e.target.value.replace(/\D/g, '');

                                    if (value.length <= 12) {
                                        handleFormChange('aadhaar', value);
                                    }
                                }}
                                error={!!errors.aadhaar}
                                helperText={errors.aadhaar}
                            />
                        </Grid>

                        {/* Pan No */}
                        <Grid className='mb-2' item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label='Pan No'
                                placeholder='Enter PAN number'
                                value={formData.pan}
                                onChange={e => handleFormChange('pan', e.target.value.toUpperCase())}
                                error={!!errors.pan}
                                helperText={errors.pan}
                            />
                        </Grid>

                        {/* Skillset */}
                        <Grid className='mb-2' item xs={12}>
                            <TextField
                                fullWidth
                                rows={4}
                                multiline
                                required
                                label='Skillset'
                                placeholder='Describe Your Skillset'
                                value={formData.skill_set}
                                onChange={e => handleFormChange('skill_set', e.target.value)}
                                error={!!errors.skill_set}
                                helperText={errors.skill_set}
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

                        {/* File Upload */}
                        <Grid className='mb-2' item xs={12}>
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
                            {errors.cv_file && (
                                <Typography color="error" variant="body2" sx={"marginTop: '10px'"}>
                                    {errors.cv_file}
                                </Typography>
                            )}
                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                                {errormessage}
                            </Typography>
                            <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                                {successmessage}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Box className='flex justify-end'>
                        {/* Hidden input for storing the uploaded file name */}
                        <input
                            type='hidden'
                            name='cv_file'
                            value={formData.cv_file}
                        />
                        <Button type="submit" variant='contained' className='mt-4'>
                            Submit Application
                        </Button>

                    </Box>
                </form>
            </CardContent>
        </Card>


    )
}

export default RecruitmentOpeningsForm
