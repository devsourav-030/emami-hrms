'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import { ToWords } from 'to-words';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { Tab, Tabs, TextField, FormLabel, Autocomplete, FormControl, InputLabel, MenuItem, Select } from '@mui/material';

import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs';
import { styled } from '@mui/material/styles';

import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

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

const ViewMedicalReimbursement = ({ applicationDeteils, medicalFiles, approvalHistory, approval_id }) => {


    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const approvalYear = [
        {
            label: (new Date().getFullYear() - 1).toString()
        },
        {
            label: (new Date().getFullYear()).toString()
        }
    ]

    const selectedYear = applicationDeteils.length > 0
        ? approvalYear.find(year => year.label === applicationDeteils[0].approva_year.toString())
        : null;

    const toWords = new ToWords();
    const [userFullName, setuserFullName] = useState('');
    const [userJobTitle, setuserJobTitle] = useState('');
    const [UserName, setUserName] = useState('');
    const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
    const [errormessage, setErrorMessage] = useState('');
    const [words, setWords] = useState(applicationDeteils[0].total_bill_amount);
    const [errormessageform, setErrorMessageForm] = useState('');
    const [loading, setLoading] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [errors, setErrors] = useState({})
    const [permission, setPermission] = useState('')
    const [successMessage, setSuccessMessage] = useState("");


    const initialData = {
        approvalYear: applicationDeteils[0].approva_year,
        totalBillAmount: applicationDeteils[0].total_bill_amount,
        permission: '',
        reason: '',
        mid: applicationDeteils[0].mid,
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        user_objection_comment: applicationDeteils[0].user_objection_comment,
    };

    console.log(applicationDeteils);


    const [formData, setFormData] = useState(initialData);

    const filePath = `/upload/medicalfile/`

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }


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

    const handleSubmit = async e => {
        e.preventDefault()

        if (!validateForm()) return

        setErrorMessage('')
        setSuccessMessage('')

        // console.log(formData);

        try {
            setLoading(true)
            const response = await axios.post('/api/self-service/medical-reimbursement/approval/approve-reject', formData)

            if (response.status === 200) {
                setSuccessMessage(response.data.message)
                setErrors({})
                setErrorMessage('')
                window.location.reload()
            } else {
                setErrorMessage(response.data.error)
            }
        } catch (error) {
            console.log(error)
            setErrorMessage('Unable to save data')
        } finally {
            setLoading(false) // Set loading to false after data fetch
        }
    }

    if (loading) {
        return <Loader />;
    }


    return (
        <>
            <Box sx={{ width: '100%' }} className='my-2 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Mediclaim Reimbursement - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
            <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-4'>
                    Mediclaim Reimbursement
                </Typography>
            </Box>

            <Box>
                <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
                <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
                <form onSubmit={handleSubmit} className='px-6'>

                    <Grid container spacing={5}>
                        <Grid item md={12} sm={12} xs={12}>
                            <Typography component={'p'}>Dear Sir,<br />
                                Please reimburse the following expenses incurred by me towards purchasing medicines for myself & my dependants during the year
                            </Typography>

                        </Grid>
                        <Grid item md={6} sm={6} xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Year</FormLabel>
                            <Autocomplete
                                options={approvalYear}
                                getOptionLabel={(option) => option.label}
                                value={selectedYear}
                                onChange={(event, newValue) => handleFormChange('approvalYear', newValue ? newValue.label : '')}
                                renderInput={(params) => <TextField {...params} label="Year" required autoComplete='off' />}
                                className='mt-2'
                            />
                        </Grid>


                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Your Name</FormLabel>
                            <TextField
                                fullWidth
                                value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
                                placeholder='Your Name'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5

                                }}

                                className='mt-3'
                                required
                                autoComplete='off'
                            />
                        </Grid>

                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Enter Designation</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Enter Designation'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5

                                }}
                                value={applicationDeteils[0].job_title}
                                onChange={e => handleFormChange('designation', e.target.value)}
                                className='mt-3'
                                required
                                autoComplete='off'
                            />

                        </Grid>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
                            <TextField
                                type='text'
                                fullWidth
                                placeholder='Enter Bill Amount'
                                value={applicationDeteils[0].total_bill_amount}
                                onChange={(e => {
                                    if (!isNaN(e.target.value) && Number(e.target.value) >= 0) {
                                        setWords(toWords.convert(Number(e.target.value)));
                                        handleFormChange("total_bill_amount", e.target.value > 0 ? e.target.value : "")
                                    }
                                })}
                                min={0}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }} className='mt-3'
                                required
                                autoComplete='off'
                            />
                        </Grid>

                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount(In Rupees)</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Rupees'
                                value={toWords.convert(Number(words))}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }} className='mt-3 mb-5'
                                required
                            />

                        </Grid>

                        {applicationDeteils[0]?.user_objection_comment && (
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Requester comment against review</FormLabel>
                                <Box className='mt-2'>
                                    <TextField
                                        fullWidth
                                        placeholder='Comment'
                                        value={formData.user_objection_comment}
                                        multiline={true}
                                        InputProps={{
                                            readOnly: applicationDeteils[0]?.status != 5

                                        }}
                                        rows={4}
                                        className='mt-3'
                                        autoComplete='off'
                                    />
                                </Box>
                            </Grid>
                        )}

                        {medicalFiles.length > 0 && (
                            <Grid item xs={12}>
                                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                    Previously Uploaded Files
                                </Typography>

                                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                    {medicalFiles.map((file, index) => (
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

                        {currentUserApprovalHistory[0]?.is_approved == "1" && (
                            < Approval
                                permission={permission}
                                handlePermissionChange={handlePermissionChange}
                                formData={formData}
                                handleFormChange={handleFormChange}
                                errors={errors}
                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                module_id='15'
                                approvar_user={currentUserApprovalHistory[0].approvar_user}
                                approval_leavel={currentUserApprovalHistory[0].approval_leavel}


                            />
                        )}
                        <Grid item md={12} sm={12} xs={12} >

                            <PermissionTab approvalHistory={approvalHistory} />

                        </Grid>
                    </Grid>
                </form>
            </Box>
        </>
    )
}

export default ViewMedicalReimbursement
