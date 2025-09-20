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
import FileUploadButton from '@/components/file-upload-button/FileUploadButton';

import Loader from '@/components/loder'
import Approval from '@/components/approvalPermissions/ResumeApproval';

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


const RecruitmentOpeningsForm = ({ candidateData }) => {
    const token = JSON.parse(localStorage.getItem('tokenData'));
    const [jobid, setJobid] = useState(0);

    const initDatas = {
        candidate_id: candidateData.candidate_id,
        employee_id: candidateData.employee_id,
        job_req_id: candidateData.job_req_id,
        prefix: candidateData.prefix,
        firstname: candidateData.firstname,
        lastname: candidateData.lastname,
        date_of_birth: dayjs(candidateData.date_of_birth).format("DD-MM-YYYY"),
        email: candidateData.email,
        mobile: candidateData.mobile,
        pan: candidateData.pan,
        aadhaar: candidateData.aadhaar,
        permanent_address: candidateData.permanent_address,
        present_address: candidateData.present_address,
        total_experiance: candidateData.total_experiance,
        current_ctc: candidateData.current_ctc,
        current_company_experiance: candidateData.current_company_experiance,
        qualification: candidateData.qualification,
        source: candidateData.source,
        othersource: candidateData.othersource,
        skill_set: candidateData.skill_set,
        cv_file: candidateData.cv_file,
        permission: '',
        reason: '',
        employee_id: token.username,
    };

    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [downloadPath, setdownloadPath] = useState('');
    const [permission, setPermission] = useState('')

    useEffect(() => {
        setJobid(candidateData.job_req_id);
        setdownloadPath(`/upload/resume_files/${candidateData.job_req_id}/`);
    }, [candidateData.job_req_id]);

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

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 11 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required candidate is rejected.'
        }

        if (formData.permission === 13 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when candidate is required.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setErrorMessage('')
        setSuccessMessage('')
        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            setLoading(true);
            const updatedFormData = { ...formData, date_of_birth: dayjs(formData.date_of_birth).format("YYYY-MM-DD") };
            const response = await axios.post('/api/recruitment/openings/candidate/DH/approve-reject', updatedFormData);

            if (response.status === 200) {
                setLoading(false);
                setFormSuccessMessage(response.data.message);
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
                    View Candidate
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
                                    inputProps={{ readOnly: true }}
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
                                    ),
                                    readOnly: true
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
                                    ), readOnly: true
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
                                inputProps={{ readOnly: true }}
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
                                inputProps={{ readOnly: true }}
                                helperText={errors.permanent_address}
                            />
                        </Grid>

                        {/* Permanent Address */}
                        <Grid className='mb-2' item md={6} xs={12}>
                            <TextField
                                fullWidth
                                label='Permanent Address'
                                placeholder='Enter your permanent address'
                                value={formData.present_address}
                                onChange={e => handleFormChange('present_address', e.target.value)}
                                multiline
                                rows={3}
                                error={!!errors.present_address}
                                inputProps={{ readOnly: true }}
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
                                    ), readOnly: true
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
                                    ), readOnly: true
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
                                    ), readOnly: true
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
                                    ), readOnly: true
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
                                    ), readOnly: true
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
                                    ), readOnly: true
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
                                    inputProps={{ readOnly: true }}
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
                                    inputProps={{ readOnly: true }}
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
                                inputProps={{ readOnly: true }}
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
                                inputProps={{ readOnly: true }}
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
                                    ), readOnly: true
                                }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                Resume Uploaded File
                            </Typography>

                            <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>

                                <li key={1} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                    <a href={`${downloadPath}${formData.cv_file}`} download>
                                        <Button
                                            component="label"
                                            role={undefined}
                                            variant="contained"
                                            required
                                            tabIndex={-1}
                                            startIcon={<i className="ri-file-download-line" />}
                                        >
                                            {formData.cv_file} {/* Show file name on button */}
                                        </Button>
                                    </a>
                                </li>

                            </ul>
                        </Grid>

                        <Approval
                            permission={permission}
                            handlePermissionChange={handlePermissionChange}
                            formData={formData}
                            handleFormChange={handleFormChange}
                            errors={errors}
                            userType="DH"
                        />

                    </Grid>


                </form>
            </CardContent>
        </Card>


    )
}

export default RecruitmentOpeningsForm
