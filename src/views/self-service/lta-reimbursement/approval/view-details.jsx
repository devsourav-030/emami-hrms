'use client'

// MUI Imports
import React, { useState, useEffect } from 'react'

import { useRouter } from 'next/navigation'

import Link from 'next/link'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { Tab, Tabs, TextField, FormLabel, Autocomplete, FormControl, InputLabel, MenuItem, Select, Checkbox, FormGroup, FormControlLabel } from '@mui/material';
import Divider from '@mui/material/Divider'
import { ToWords } from 'to-words'
import axios from 'axios'

import dayjs from 'dayjs'

import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import DynamicDatePicker from '@/components/date-picker/datePicker'

import Approval from '@/components/approvalPermissions/approval';
import Loader from '@/components/loder';

const ViewltaReimbursement = ({ applicationDeteils, approvalHistory, approval_id, LtaFiles, myselectedFamilies, Families }) => {
    let currentUserApprovalHistory = [];
    const filePath = `/upload/ltafile/`

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }




    const token = JSON.parse(localStorage.getItem('tokenData'));
    const router = useRouter()
    const toWords = new ToWords()

    const initialData = {
        employee_id: applicationDeteils[0].employee_id,
        place_name: applicationDeteils[0].place_name,
        visitor_number: applicationDeteils[0].visitor_number,
        train_fare: applicationDeteils[0].train_fare,
        holiday_from: dayjs(applicationDeteils[0].holiday_from).format("DD-MM-YYYY"),
        holiday_upto: dayjs(applicationDeteils[0].holiday_upto).format("DD-MM-YYYY"),
        from_date: dayjs(applicationDeteils[0].from_date).format("DD-MM-YYYY"),
        to_date: dayjs(applicationDeteils[0].to_date).format("DD-MM-YYYY"),
        journy_date: dayjs(applicationDeteils[0].journy_date).format("DD-MM-YYYY"),
        total_bill_amount: applicationDeteils[0].amount,
        mobile_number: applicationDeteils[0].mobile,
        ltaid: applicationDeteils[0].ltaid,
        permission: '',
        reason: '',
        approval_id: approval_id,
        medical: '',
        family: myselectedFamilies,
        is_return: applicationDeteils[0].is_return,
        return_place_name: applicationDeteils[0].return_place_name,
        return_journy_date: dayjs(applicationDeteils[0].return_journy_date).format("DD-MM-YYYY"),
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        user_objection_comment: applicationDeteils[0].user_objection_comment,
    };

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const [formData, setFormData] = useState(initialData)
    const [errormessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState("");
    const [currentTab, setCurrentTab] = React.useState(0);
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false);
    const [isReturn, setIsReturn] = useState(false);
    const [permission, setPermission] = useState('')
    const [selectedFamilies, setSelectedFamilies] = useState(myselectedFamilies);

    useEffect(() => {
        if (formData.is_return == 1) {
            setIsReturn(true);
        }
    }, [])

    const handleisReturnChange = (event) => {
        setIsReturn(event.target.checked);

        if (event.target.checked === true) {
            handleFormChange('is_return', 1);
        } else {
            handleFormChange('is_return', 0);
        }

    };

    const handleFamilyChange = (id, checked) => {
        let newSelected = [...selectedFamilies];

        if (checked) {
            // If checked and not already selected, add id
            if (!newSelected.includes(id)) {
                newSelected.push(id);
            }
        } else {
            // If unchecked, remove id
            newSelected = newSelected.filter(item => item !== id);
        }

        setSelectedFamilies(newSelected);

        // Update formData.family and visitor_number accordingly:
        setFormData(prevData => ({
            ...prevData,
            family: newSelected,
            visitor_number: newSelected.length,
        }));
    };

    const handleChangeTab = (event, newValue) => {
        setCurrentTab(newValue);
    };

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 2 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is Approved.'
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

    const formatDate = (date) => {
        if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
            return date; // Already in correct format
        } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
            return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
        } else {
            return null; // Handle invalid dates gracefully
        }
    };

    const handleSubmit = async event => {

        event.preventDefault()

        if (!validateForm()) return;

        try {
            setErrorMessage('');
            setSuccessMessage('');
            setLoading(true)
            const response = await axios.post('/api/self-service/lta-reimbursement/approval/approve-reject', formData)

            if (response.status === 200) {
                setLoading(false)
                setSuccessMessage(response.data.message)
                setErrors({})
                setErrorMessage('')

                window.location.reload()
            } else {
                setLoading(false);
                setErrorMessage(response.data.error)
            }
        } catch (error) {
            console.log(error)
            setErrorMessage('Unable to save data')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <Loader />;
    }


    return (
        <>
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    LTA Reimbursement - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
            <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-4'>
                    Lta Reimbursement
                </Typography>
            </Box>
            <Box>
                <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
                <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
                <form onSubmit={handleSubmit} className='px-6'>
                    <Grid container spacing={5}>
                        <Grid item md={12} sm={12} xs={12}>
                            <Typography component={'p'}>
                                Dear Sir,
                                <br />
                                Please reimburse the following expenses incurred by me towards journey
                            </Typography>
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Your Name'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                name='name'
                                value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
                                className='mt-3'
                            />
                        </Grid>

                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Enter Designation'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                name='designation'
                                value={applicationDeteils[0].job_title}
                                className='mt-3'
                            />
                        </Grid>

                        <Grid item md={6} sm={6} xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Leave From</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker defaultValue={formData.holiday_from} name='holiday_from' label='From' inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    onChange={e => handleFormChange('holiday_from', e.target.value)}
                                    error={!!errors.holiday_from}
                                    helperText={errors.holiday_from}
                                />
                            </Box>
                        </Grid>

                        <Grid item md={6} sm={6} xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Leave Upto</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.holiday_upto}
                                    name='holiday_upto'
                                    label='From Date'
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    onChange={e => handleFormChange('holiday_upto', e.target.value)}
                                    error={!!errors.holiday_upto}
                                    helperText={errors.holiday_upto}
                                />
                            </Box>
                        </Grid>



                        <Grid item md={6} sm={6} xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker defaultValue={formData.from_date} name='from_date' label='From' inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    onChange={e => handleFormChange('from_date', e.target.value)}
                                    error={!!errors.from_date}
                                    helperText={errors.from_date}
                                />
                            </Box>


                        </Grid>

                        <Grid item md={6} sm={6} xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>

                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.to_date}
                                    name='to_date'
                                    label='From Date'
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    onChange={e => handleFormChange('to_date', e.target.value)}
                                    error={!!errors.to_date}
                                    helperText={errors.to_date}
                                />
                            </Box>


                        </Grid>

                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>


                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    name='journy_date'
                                    label='Date of Journey'
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    defaultValue={formData.journy_date}
                                    onChange={e => handleFormChange('journy_date', e.target.value)}
                                    error={!!errors.journy_date}
                                    helperText={errors.journy_date}

                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place of Journey</FormLabel>
                            <TextField
                                sx={{ marginTop: 3 }}
                                label='Balasore To'
                                placeholder='Place of Journey'
                                name='place_name'
                                type='text'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-road-map-line' />
                                        </InputAdornment>
                                    ), readOnly: applicationDeteils[0]?.status != 5
                                }}
                                InputLabelProps={{ shrink: true }}
                                fullWidth
                                value={formData.place_name}
                                onChange={e => handleFormChange('place_name', e.target.value)}
                                error={!!errors.place_name}
                                helperText={errors.place_name}
                            />
                        </Grid>
                        <Grid item md={12} sm={12} xs={12}>
                            {/* <Checkbox onChange={handleAnonymousChange} label="Anonymous" checked={isAnonymous} />Anonymous */}
                            <Checkbox
                                checked={isReturn}
                                onChange={handleisReturnChange}
                                inputProps={{ 'aria-label': 'controlled' }}
                            />Return Journey
                        </Grid>
                        {isReturn && (
                            <>
                                <Grid item md={6} sm={6} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Date of Journey</FormLabel>


                                    <Box className='mt-3'>
                                        <DynamicDatePicker
                                            name='return_journy_date'
                                            label='Date of Journey'
                                            inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                            defaultValue={formData.return_journy_date}
                                            onChange={e => handleFormChange('return_journy_date', e.target.value)}
                                            error={!!errors.return_journy_date}
                                            helperText={errors.return_journy_date}

                                        />
                                    </Box>
                                </Grid>
                                <Grid item md={6} sm={6} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Place of Journey</FormLabel>
                                    <TextField
                                        sx={{ marginTop: 3 }}
                                        label='To Balasore'
                                        placeholder='Return Place of Journey'
                                        name='return_place_name'
                                        type='text'
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-road-map-line' />
                                                </InputAdornment>
                                            ), readOnly: applicationDeteils[0]?.status != 5
                                        }}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                        value={formData.return_place_name}
                                        onChange={e => handleFormChange('return_place_name', e.target.value)}
                                        error={!!errors.return_place_name}
                                        helperText={errors.return_place_name}
                                    />
                                </Grid>
                            </>
                        )}

                        <Grid item md={12} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Family Member</FormLabel>
                            <FormGroup row >
                                {Families && Families.map(family => (
                                    <FormControlLabel sx={{ width: '32%' }}
                                        key={family.id}
                                        control={
                                            <Checkbox
                                                checked={selectedFamilies.includes(family.id)}
                                                onChange={e => handleFamilyChange(family.id, e.target.checked)}
                                                disabled={true}

                                            />
                                        }
                                        label={family.label}
                                    />
                                ))}
                            </FormGroup>
                        </Grid>

                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Person</FormLabel>
                            <TextField
                                sx={{ marginTop: 3 }}
                                label="No. of Person"
                                name="visitor_number"
                                type="number"
                                fullWidth
                                autoComplete="off"
                                value={formData.visitor_number}
                                onChange={e => {
                                    handleFamilyChange(0, true);
                                }}
                                error={!!errors.visitor_number}
                                helperText={errors.visitor_number}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                            />

                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                                Expenditure Per Person
                            </FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Train fare AC III tire to and from'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    ), readOnly: applicationDeteils[0]?.status != 5
                                }}
                                name='train_fare'
                                value={formData.train_fare}
                                onChange={e => handleFormChange('train_fare', e.target.value)}
                                error={!!errors.train_fare}
                                helperText={errors.train_fare}
                                className='mt-3'
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Total Bill Amount'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                className='mt-3'
                                name='total_bill_amount'
                                value={formData.train_fare * formData.visitor_number}
                                onChange={e => handleFormChange('total_bill_amount', e.target.value)}
                                error={!!errors.total_bill_amount}
                                helperText={errors.total_bill_amount}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount(In Rupees)</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Rupees'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-money-rupee-circle-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                className='mt-3 mb-5'
                                name='rupees'
                                value={toWords.convert(Number(formData.train_fare * formData.visitor_number))}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Empcode</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='Empcode'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                className='mt-3'
                                name='empcode'
                                value={applicationDeteils[0].employee_id}
                            />
                        </Grid>

                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='SAP ID'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                className='mt-3'
                                name='sap_id'
                                value={applicationDeteils[0].employee_id}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
                            <TextField
                                fullWidth
                                variant='outlined'
                                type='Number'
                                placeholder='Enter Mobile Number'
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-smartphone-line' />
                                        </InputAdornment>
                                    )
                                }}
                                name='mobile_number'
                                value={applicationDeteils[0].mobile}

                            />
                        </Grid>
                        {LtaFiles.length > 0 && (
                            <Grid item xs={12}>
                                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                    Previously Uploaded Files
                                </Typography>

                                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                    {LtaFiles.map((file, index) => (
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
                        {currentUserApprovalHistory[0]?.is_approved == "1" && (
                            < Approval
                                permission={permission}
                                handlePermissionChange={handlePermissionChange}
                                formData={formData}
                                handleFormChange={handleFormChange}
                                errors={errors}
                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                module_id='16'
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

export default ViewltaReimbursement
