'use client'

// React Imports
import { useState, useEffect, useRef } from 'react';
import * as React from 'react';

import { useRouter } from 'next/navigation';

import dynamic from 'next/dynamic';

import { Tab, Tabs, TextField, FormLabel, Autocomplete, FormControl, InputLabel, MenuItem, Select } from '@mui/material';

/* MUI Imports */
import Divider from '@mui/material/Divider'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';

import Box from '@mui/material/Box';

import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

import axios from 'axios';

import InputAdornment from '@mui/material/InputAdornment'


/* Internal Component Imports */
import { data } from 'autoprefixer';


import dayjs from 'dayjs'

import Link from '@components/Link';
import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const SparshPage = ({ applicationDeteils, approvalHistory, approval_id, issueList }) => {

    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const router = useRouter()
    const [userFullName, setuserFullName] = useState('');
    const [userEmployeeCode, setuserEmployeeCode] = useState('');
    const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState("");
    const [error, setError] = useState(false);
    const [concernDetails, setconcernDetails] = useState("")
    const [username, setUsername] = useState("")
    const [userBusinessUnitId, setuserBusinessUnitId] = useState("")

    const [userHrHead, setuserHrHead] = useState("")
    const [userAccountHead, setuserAccountHead] = useState("")
    const [department, setDepartment] = useState([]);
    const [email, setemail] = useState("")
    const [mobilenumber, setMobilenumber] = useState("")
    const [designation, setDesignation] = useState("")
    const [loading, setLoading] = useState(false);
    const [currentTab, setCurrentTab] = React.useState(0);
    const [errors, setErrors] = useState({})
    const [permission, setPermission] = useState('')

    const initialData = {
        concernDetails: applicationDeteils[0].description,
        qrid: applicationDeteils[0].qrid,
        repaire_issue: applicationDeteils[0].repaire_issue,
        permission: '',
        reason: '',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
    }

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const [formData, setFormData] = useState(initialData);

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



    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setSuccessMessage('')
        setErrorMessage('')
        setLoading(true);

        try {
            console.log(formData);



            const response = await axios.post("/api/self-service/quarter-repaire-request/approval/approve-reject", formData);

            if (response.data.status === 200) {
                setLoading(false);
                setSuccessMessage(response.data.message);
                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);
                setErrorMessage(response.data.message);
            } else {
                setErrorMessage(response.data.message);
            }
        } catch (error) {
            console.log(error);
            setErrorMessage("Unable to save data");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader />;
    }


    return (
        <>
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Quarter Repaire - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
            <Card className='m-5 p-5'>
                <CardContent>
                    <Box className='flex justify-center'>
                        <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                            <Grid item xs={12}>
                                <Box className='flex justify-between'>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}> Quarter Repaire
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    {/* Form Section */}
                    <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                    <div style={{ color: "green", textAlign: "center" }}>{successmessage}</div>

                    <form className='flex justify-center' onSubmit={handleSubmit}>
                        <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>

                            {/* Name and Employee Code */}
                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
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
                                        readOnly: true

                                    }}

                                    className='mt-3'
                                    required
                                    autoComplete='off'
                                />
                            </Grid>
                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
                                <TextField
                                    fullWidth
                                    autoComplete='off'
                                    variant="outlined"
                                    value={applicationDeteils[0].employee_id}
                                    placeholder='Enter Employee Code'
                                    className='mt-3'
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-user-3-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: true
                                    }}

                                    required
                                />
                            </Grid>

                            {/* Department and Section */}
                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                                <TextField
                                    fullWidth
                                    autoComplete='off'
                                    variant="outlined"
                                    value={applicationDeteils[0].department}
                                    placeholder='Department'

                                    //onChange={e => handleFormChange('contractorname', e.target.value)}
                                    className='mt-3'
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-user-community-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: true
                                    }}
                                    required
                                />
                            </Grid>



                            {/* Designation and Contact Details */}
                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                                <TextField
                                    fullWidth
                                    autoComplete='off'
                                    variant="outlined"
                                    value={applicationDeteils[0].job_title}
                                    placeholder='Enter Designation'

                                    //onChange={e => handleFormChange('designation', e.target.value)}
                                    className='mt-3'
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-briefcase-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: true
                                    }}
                                    required
                                />
                            </Grid>
                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
                                <TextField
                                    fullWidth
                                    autoComplete='off'
                                    type='number'
                                    variant="outlined"
                                    value={applicationDeteils[0].mobile}

                                    //helperText={error ? "Please enter a 10-digit phone number" : ""}
                                    //error={error}
                                    placeholder='Enter Mobile Number'

                                    //onChange={e => handleFormChange('mobileNumber', e.target.value)}
                                    className='mt-3'
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-phone-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: true
                                    }}
                                    required
                                />
                            </Grid>

                            <Grid item md={6} sm={12} xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Email Address</FormLabel>
                                <TextField
                                    fullWidth
                                    autoComplete='off'
                                    variant="outlined"
                                    value={applicationDeteils[0].email}
                                    placeholder='Enter Email Address'
                                    helperText={error ? "Please enter a valid email address" : ""}
                                    error={error}
                                    className='mt-3'
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-mail-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: true
                                    }}
                                    required
                                />
                            </Grid>
                            <Grid item xs={6}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Issue Type</FormLabel>
                                <Autocomplete
                                    disableCloseOnSelect
                                    id='combo-box-demo'
                                    options={issueList}
                                    getOptionLabel={option => option.label}
                                    onChange={(event, newValue) => handleFormChange('repaire_issue', newValue?.id || '')}
                                    value={issueList.find((issueList) => issueList.id === formData.repaire_issue) || null}
                                    renderInput={params => <TextField {...params} label='Issue Type' />}
                                    className='mt-2'
                                    InputProps={{
                                        readOnly: applicationDeteils[0]?.status !== 5,

                                    }}
                                    required
                                />
                            </Grid>
                            {/* Description of Concern */}
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>
                                <Box className='mt-2'>
                                    <TinyMceEditor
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
                                        value={formData.concernDetails}
                                        onEditorChange={content => handleFormChange('concernDetails', content)}
                                        required
                                        error={!!errors.concernDetails}
                                        helperText={errors.concernDetails}
                                        readOnly={applicationDeteils[0]?.status != 5}
                                    />
                                </Box>
                                {/* Validation Error Message */}
                                {errors.concernDetails && (
                                    <Typography color="error" variant="body2" sx={"marginTop: '10px'"}>
                                        {errors.concernDetails}
                                    </Typography>
                                )}
                            </Grid>

                            {/* Submit Button */}
                            {currentUserApprovalHistory[0]?.is_approved == "1" && (
                                < Approval
                                    permission={permission}
                                    handlePermissionChange={handlePermissionChange}
                                    formData={formData}
                                    handleFormChange={handleFormChange}
                                    errors={errors}
                                    business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                    module_id={currentUserApprovalHistory[0].mid}
                                    approvar_user={currentUserApprovalHistory[0].approvar_user}
                                    approval_leavel={currentUserApprovalHistory[0].approval_leavel}


                                />
                            )}
                            <Grid item md={12} sm={12} xs={12} >

                                <PermissionTab approvalHistory={approvalHistory} />

                            </Grid>
                        </Grid>
                    </form>
                </CardContent>
            </Card >
        </>
    );
};

export default SparshPage;
