'use client'

/* MUI Imports */
import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Divider, FormLabel, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import axios from 'axios';

// Internal component imports
import dayjs from 'dayjs';
import InputAdornment from '@mui/material/InputAdornment'

import DynamicDatePicker from '@/components/date-picker/datePicker'
import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'
import Loader from '@/components/loder';
import Approval from '@/components/approvalPermissions/approval';

const VehicleRequirementSlip = ({ applicationDeteils, approvalHistory, approval_id, vehicleTypes, formattedData, Employees }) => {
    const router = useRouter();

    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const initialData = {
        purpose: applicationDeteils[0].purpose,
        visitor_number: applicationDeteils[0].visitor_number,
        journy_date: dayjs(applicationDeteils[0].journy_date).format("DD-MM-YYYY"),
        journy_start_on: dayjs(applicationDeteils[0].journy_start_on).format("DD-MM-YYYY HH:mm:ss"),
        journy_start_status: applicationDeteils[0].journy_start_status,
        journy_vehicle_no: applicationDeteils[0].journy_vehicle_no,
        journy_vehicle_type_id: applicationDeteils[0].journy_vehicle_type_id,

        return_journy_status: applicationDeteils[0].return_journy_status,
        train_number: applicationDeteils[0].train_number,
        starting_from: applicationDeteils[0].starting_from,
        destination_to: applicationDeteils[0].destination_to,
        return_visitor_number: applicationDeteils[0].return_visitor_number,
        return_journy_date: dayjs(applicationDeteils[0].return_journy_date).format("DD-MM-YYYY"),
        return_journy_start_on: dayjs(applicationDeteils[0].return_journy_start_on).format("DD-MM-YYYY HH:mm:ss"),
        return_train_number: applicationDeteils[0].return_train_number,
        return_starting_from: applicationDeteils[0].return_starting_from,
        return_destination_to: applicationDeteils[0].return_destination_to,
        vhrid: applicationDeteils[0].vhrid,
        return_vehicle_no: applicationDeteils[0].return_vehicle_no || '',
        return_vehicle_type_id: applicationDeteils[0].return_vehicle_type_id || '',
        permission: '',
        reason: '',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        current_date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
        journy_driverPhoneNo: applicationDeteils[0].journy_driverPhoneNo,
        return_driverPhoneNo: applicationDeteils[0].return_driverPhoneNo,
        journy_shere_employeeID: applicationDeteils[0].journy_shere_employeeID,
        return_shere_employeeID: applicationDeteils[0].return_shere_employeeID,


    }

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }


    const [permission, setPermission] = useState('')
    const [userFullName, setuserFullName] = useState('');
    const [userJobTitle, setuserJobTitle] = useState('');
    const [UserName, setUserName] = useState('');
    const [loading, setLoading] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [department, setDepartment] = useState([]);
    const [email, setemail] = useState("")
    const [mobilenumber, setMobilenumber] = useState("")
    const [designation, setDesignation] = useState("")
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({})
    const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
    const [journy_vehicle_type_id, setjourny_vehicle_type_id] = useState(0)
    const [return_vehicle_type_id, setreturn_vehicle_type_id] = useState(0)

    useEffect(() => {
        const token = JSON.parse(window.localStorage.getItem('tokenData'));

        setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
        setuserJobTitle(token.userJobTitle);
        setUserName(token.username);
        setuserBusinessUnitId(token.userBusinessUnitId);
        setemail(token.userEmail)
        setDepartment(token.userDepartment)
        setMobilenumber(token.userMobile)
        setDesignation(token.userJobTitle)
    }, [])



    const handleInput = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const validateForm = () => {
        const newErrors = {};

        if (!formData.permission) {
            newErrors.permission = 'Permission is required.';
        } else if (formData.permission == '2') {
            if (formData.journy_start_status == '0') {
                if (!formData.journy_vehicle_no) {
                    newErrors.journy_vehicle_no = 'Vehicle Number is required.';
                }

                if (!formData.journy_driverPhoneNo) {
                    newErrors.journy_driverPhoneNo = 'Driver Phone Number is required.';
                }

                if (!formData.journy_vehicle_type_id) {
                    newErrors.journy_vehicle_type_id = 'Vehicle Status is required.';
                }

                if (formData.journy_vehicle_type_id === 2 && !formData.journy_shere_employeeID) {
                    newErrors.journy_shere_employeeID = 'Employee is required for shared vehicle.';
                }

                if (!formData.reason || !formData.reason.trim()) {
                    newErrors.reason = 'Comment is required.';
                }
            } else if (formData.journy_start_status > 0 && formData.return_journy_status == '0') {
                if (!formData.return_vehicle_no) {
                    newErrors.return_vehicle_no = 'Return Vehicle Number is required.';
                }

                if (!formData.return_driverPhoneNo) {
                    newErrors.return_driverPhoneNo = 'Driver Phone Number is required.';
                }

                if (!formData.return_vehicle_type_id) {
                    newErrors.return_vehicle_type_id = 'Return Vehicle Status is required.';
                }

                if (formData.return_vehicle_type_id == '2' && !formData.return_shere_employeeID) {
                    newErrors.return_shere_employeeID = 'Employee is required for shared vehicle.';
                }


                if (!formData.reason || !formData.reason.trim()) {
                    newErrors.reason = 'Comment is required.';
                }
            }
        } else if (formData.permission == '3') {
            if (!formData.reason || !formData.reason.trim()) {
                newErrors.reason = 'Comment is required when permission is rejected.';
            }
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }


    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) return

        try {

            setLoading(true);
            const response = await axios.post("/api/self-service/vehicle-requirement/approval/approve-reject", formData);

            setSuccessMessage('')
            setErrorMessage('')

            if (response.data.status === 200) {
                setLoading(false);
                setSuccessMessage(response.data.message);

                router.replace(`/self-service/vehicle-requirement/approval/pending/search?startDate=${formattedData.fromDate}&endDate=${formattedData.toDate}`);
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
    }


    if (loading) {
        return <Loader />;
    }


    return (
        <Box className='px-5 pb-5 bg-gray-150'>
            {/* <Divider variant='middle' className='my-8' /> */}
            <Box>
                {/* Form Section */}
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='px-5'>

                        {/*===========Details of Onward journey============*/}
                        <Grid item md={12} sm={12} xs={12} className='my-5'>
                            <Divider><Typography color="secondary" className='font-medium text-xl text-primary'>Details of  {
                                formData.journy_start_status === 0 ?
                                    'Onward' : 'Return'} journey</Typography></Divider>
                        </Grid>


                        {
                            formData.journy_start_status === 0 ? (
                                <>
                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="visitor_number" fullWidth
                                            autoComplete='off' value={formData.visitor_number} onChange={(e) => handleInput("visitor_number", e.target.value > 0 ? e.target.value : "")}
                                            InputProps={{
                                                readOnly: true
                                            }} required
                                            error={!!errors.visitor_number}
                                            helperText={errors.visitor_number}
                                        />
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

                                        <Box className='mt-3'>
                                            <DynamicDatePicker

                                                // defaultValue="2023-12-19"
                                                name='journy_date'
                                                label="Journy Date"
                                                value={formData.journy_date}
                                                defaultValue={formData.journy_date}
                                                inputProps={{ readOnly: true }}

                                                //inputProps={{ format: 'YYYY/MM/DD' }}
                                                onChange={(e) => handleInput("journy_date", e.target.value)}
                                                required
                                                error={!!errors.journy_date}
                                                helperText={errors.journy_date}
                                            />
                                        </Box>
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>
                                        <Box className='mt-3'>
                                            <DynamicDateTimePicker

                                                // defaultValue="2023-12-19"
                                                name='journy_start_on'
                                                label="Journey Start Time"
                                                value={formData.journy_start_on}
                                                defaultValue={formData.journy_start_on}
                                                inputProps={{ readOnly: true }}
                                                onChange={(e) => handleInput("journy_start_on", e.target.value)}
                                                required
                                                error={!!errors.journy_start_on}
                                                helperText={errors.journy_start_on}
                                            />
                                        </Box>
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} type='number' name="train_number" fullWidth
                                            autoComplete='off' value={formData.train_number} onChange={(e) => handleInput("train_number", e.target.value > 0 ? e.target.value : "")}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-train-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }}
                                            error={!!errors.train_number}
                                            helperText={errors.train_number}
                                            required />
                                    </Grid>
                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} name="starting_from" fullWidth
                                            autoComplete='off' value={formData.starting_from} onChange={(e) => handleInput("starting_from", e.target.value)}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-map-pin-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }}
                                            error={!!errors.starting_from}
                                            helperText={errors.starting_from}
                                            required />
                                    </Grid>
                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} name="destination_to" fullWidth
                                            autoComplete='off' value={formData.destination_to} onChange={(e) => handleInput("destination_to", e.target.value)}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-map-pin-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }} required
                                            error={!!errors.destination_to}
                                            helperText={errors.destination_to}
                                        />
                                    </Grid>
                                    {/*===========Approval Section============*/}

                                    <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                        <Divider><Typography color="secondary" className='font-medium text-lg text-slate-900'>Approval of Vehicle Application</Typography></Divider>
                                    </Grid>
                                    <Grid item md={6} sm={12} xs={12} className='mt-5'>
                                        <Divider className="my-5">
                                            <Typography color="primary" className="font-medium text-primary text-lg text-center">
                                                Vehicle Information
                                            </Typography>
                                        </Divider>
                                        <Grid container spacing={2} className='p-6 border rounded mt-5'>
                                            <Grid item md={12} sm={12} xs={12}>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                                <TextField
                                                    sx={{ marginTop: 3 }}
                                                    name="journy_vehicle_no"
                                                    fullWidth
                                                    autoComplete='off'
                                                    value={
                                                        formData.journy_vehicle_no

                                                    }
                                                    onChange={(e) => handleInput('journy_vehicle_no', e.target.value)}
                                                    InputProps={{
                                                        startAdornment: (
                                                            <InputAdornment position='start'>
                                                                <i className='ri-info-card-line' />
                                                            </InputAdornment>
                                                        ),
                                                        readOnly: applicationDeteils[0]?.journy_start_status > 0
                                                    }}

                                                    error={!!errors.journy_vehicle_no}
                                                    helperText={errors.journy_vehicle_no}
                                                />

                                            </Grid>
                                            <Grid item md={12} sm={12} xs={12}>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Driver Phone</FormLabel>
                                                <TextField
                                                    sx={{ marginTop: 3 }}
                                                    name="journy_driverPhoneNo"
                                                    fullWidth
                                                    autoComplete='off'
                                                    value={
                                                        formData.journy_driverPhoneNo

                                                    }
                                                    onChange={(e) => handleInput('journy_driverPhoneNo', e.target.value)}
                                                    InputProps={{
                                                        startAdornment: (
                                                            <InputAdornment position='start'>
                                                                <i className='ri-phone-line' />
                                                            </InputAdornment>
                                                        ),
                                                        readOnly: applicationDeteils[0]?.journy_start_status > 0
                                                    }}

                                                    error={!!errors.journy_driverPhoneNo}
                                                    helperText={errors.journy_driverPhoneNo}
                                                />

                                            </Grid>
                                            <Grid item md={12} sm={12} xs={12} className='mt-5 mb-6 ' >
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Type</FormLabel>
                                                <FormControl fullWidth className='mt-3'>
                                                    <InputLabel id='permission-label'>Vehicle Type </InputLabel>
                                                    <Select

                                                        value={formData.journy_vehicle_type_id}
                                                        label='Purpose'
                                                        onChange={(e) => {
                                                            handleFormChange('journy_vehicle_type_id', e.target.value);
                                                            setjourny_vehicle_type_id(e.target.value);
                                                        }}
                                                        InputLabel={{
                                                            shrink: true,
                                                        }}

                                                        required
                                                        inputProps={{ readOnly: applicationDeteils[0]?.journy_start_status > 0 }}
                                                        error={!!errors.journy_vehicle_type_id}
                                                        helperText={errors.journy_vehicle_type_id}
                                                    >
                                                        <MenuItem key='0' value=''>Select One</MenuItem>
                                                        {vehicleTypes.map((vehicleType, index) => (
                                                            <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                                        ))}
                                                    </Select>

                                                </FormControl>
                                            </Grid>
                                            {journy_vehicle_type_id == '2' && (
                                                <Grid item md={12} sm={12} xs={12}>
                                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Share With</FormLabel>
                                                    <Autocomplete
                                                        disableCloseOnSelect
                                                        id='combo-box-demo'
                                                        options={Employees}
                                                        getOptionLabel={option => option.label}
                                                        onChange={(event, newValue) => handleFormChange('journy_shere_employeeID', newValue?.id || '')}
                                                        renderInput={params => <TextField {...params} label='Share With' />}
                                                        className='mt-2'

                                                    />

                                                    {errors.journy_shere_employeeID && (
                                                        <Typography color="error" variant="body2" sx={"marginTop: '10px'"}>
                                                            {errors.journy_shere_employeeID}
                                                        </Typography>
                                                    )}

                                                </Grid>
                                            )}
                                        </Grid>

                                    </Grid>
                                    <Grid item md={6} sm={12} xs={12} className='px-6'>
                                        <Grid item md={12} sm={12} xs={12}  >
                                            <Approval
                                                permission={permission}
                                                handlePermissionChange={handlePermissionChange}
                                                formData={formData}
                                                handleFormChange={handleFormChange}
                                                errors={errors}
                                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                                module_id='18'
                                                approvar_user={currentUserApprovalHistory[0].approvar_user}
                                                approval_leavel={currentUserApprovalHistory[0].approval_leavel}
                                            />
                                        </Grid>

                                    </Grid>

                                </>
                            ) : (
                                <>

                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="visitor_number" fullWidth
                                            autoComplete='off' value={formData.return_visitor_number} onChange={(e) => handleInput("visitor_number", e.target.value > 0 ? e.target.value : "")}
                                            InputProps={{
                                                readOnly: true
                                            }} required
                                            error={!!errors.visitor_number}
                                            helperText={errors.visitor_number}
                                        />
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

                                        <Box className='mt-3'>
                                            <DynamicDatePicker

                                                // defaultValue="2023-12-19"
                                                name='journy_date'
                                                label="Journy Date"
                                                value={formData.return_journy_date}
                                                defaultValue={formData.return_journy_date}
                                                inputProps={{ readOnly: true }}

                                                //inputProps={{ format: 'YYYY/MM/DD' }}
                                                onChange={(e) => handleInput("return_journy_date", e.target.value)}
                                                required
                                                error={!!errors.return_journy_date}
                                                helperText={errors.return_journy_date}
                                            />
                                        </Box>
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>
                                        <Box className='mt-3'>
                                            <DynamicDateTimePicker

                                                // defaultValue="2023-12-19"
                                                name='journy_start_on'
                                                label="Journey Start Time"
                                                value={formData.return_journy_start_on}
                                                defaultValue={formData.return_journy_start_on}
                                                inputProps={{ readOnly: true }}
                                                onChange={(e) => handleInput("journy_start_on", e.target.value)}
                                                required
                                                error={!!errors.return_journy_start_on}
                                                helperText={errors.return_journy_start_on}
                                            />
                                        </Box>
                                    </Grid>
                                    <Grid item md={4} sm={6} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} type='number' name="train_number" fullWidth
                                            autoComplete='off' value={formData.return_train_number} onChange={(e) => handleInput("train_number", e.target.value > 0 ? e.target.value : "")}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-train-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }}
                                            error={!!errors.return_train_number}
                                            helperText={errors.return_train_number}
                                            required />
                                    </Grid>
                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} name="starting_from" fullWidth
                                            autoComplete='off' value={formData.return_starting_from} onChange={(e) => handleInput("return_starting_from", e.target.value)}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-map-pin-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }}
                                            error={!!errors.return_starting_from}
                                            helperText={errors.return_starting_from}
                                            required />
                                    </Grid>
                                    <Grid item md={4} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
                                        <TextField sx={{ marginTop: 3 }} name="return_destination_to" fullWidth
                                            autoComplete='off' value={formData.return_destination_to} onChange={(e) => handleInput("return_destination_to", e.target.value)}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position='start'>
                                                        <i className='ri-map-pin-line' />
                                                    </InputAdornment>
                                                ),
                                                readOnly: true
                                            }} required
                                            error={!!errors.return_destination_to}
                                            helperText={errors.return_destination_to}
                                        />
                                    </Grid>
                                    {/*===========Approval Section============*/}

                                    <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                        <Divider><Typography color="secondary" className='font-medium text-lg text-slate-900'>Approval of Vehicle Application</Typography></Divider>
                                    </Grid>
                                    <Grid item md={6} sm={12} xs={12} className='mt-5'>
                                        <Divider className="my-5">
                                            <Typography color="primary" className="font-medium text-primary text-lg text-center">
                                                Vehicle Information
                                            </Typography>
                                        </Divider>
                                        <Grid container spacing={2} className='p-6 border rounded mt-5'>
                                            <Grid item md={12} sm={12} xs={12}>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                                <TextField
                                                    sx={{ marginTop: 3 }}
                                                    name="return_vehicle_no"
                                                    fullWidth
                                                    autoComplete='off'
                                                    value={
                                                        formData.return_vehicle_no

                                                    }
                                                    onChange={(e) => handleInput('return_vehicle_no', e.target.value)}
                                                    InputProps={{
                                                        startAdornment: (
                                                            <InputAdornment position='start'>
                                                                <i className='ri-info-card-line' />
                                                            </InputAdornment>
                                                        ),
                                                        readOnly: applicationDeteils[0]?.return_journy_status > 0
                                                    }}

                                                    error={!!errors.return_vehicle_no}
                                                    helperText={errors.return_vehicle_no}
                                                />

                                            </Grid>
                                            <Grid item md={12} sm={12} xs={12}>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Driver Phone</FormLabel>
                                                <TextField
                                                    sx={{ marginTop: 3 }}
                                                    name="return_driverPhoneNo"
                                                    fullWidth
                                                    autoComplete='off'
                                                    value={
                                                        formData.return_driverPhoneNo

                                                    }
                                                    onChange={(e) => handleInput('return_driverPhoneNo', e.target.value)}
                                                    InputProps={{
                                                        startAdornment: (
                                                            <InputAdornment position='start'>
                                                                <i className='ri-phone-line' />
                                                            </InputAdornment>
                                                        ),

                                                    }}

                                                    error={!!errors.return_driverPhoneNo}
                                                    helperText={errors.return_driverPhoneNo}
                                                />

                                            </Grid>
                                            <Grid item md={12} sm={12} xs={12} className='mt-5 mb-6 ' >
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Type</FormLabel>
                                                <FormControl fullWidth className='mt-3'>
                                                    <InputLabel id='permission-label'>Vehicle Type </InputLabel>
                                                    <Select

                                                        value={formData.return_vehicle_type_id}
                                                        label='Purpose'
                                                        onChange={(e) => {
                                                            handleFormChange('return_vehicle_type_id', e.target.value);
                                                            setreturn_vehicle_type_id(e.target.value);
                                                        }}
                                                        InputLabel={{
                                                            shrink: true,
                                                        }}


                                                        inputProps={{ readOnly: applicationDeteils[0]?.return_journy_status > 0 }}
                                                        error={!!errors.return_vehicle_no}
                                                        helperText={errors.return_vehicle_no}
                                                    >
                                                        <MenuItem key='0' value=''>Select One</MenuItem>
                                                        {vehicleTypes.map((vehicleType, index) => (
                                                            <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                                        ))}
                                                    </Select>

                                                </FormControl>
                                            </Grid>


                                            {return_vehicle_type_id == '2' && (
                                                <Grid item md={12} sm={12} xs={12}>
                                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Share With</FormLabel>
                                                    <Autocomplete
                                                        disableCloseOnSelect
                                                        id='combo-box-demo'
                                                        options={Employees}
                                                        getOptionLabel={option => option.label}
                                                        onChange={(event, newValue) => handleFormChange('return_shere_employeeID', newValue?.id || '')}
                                                        renderInput={params => <TextField {...params} label='Share With' />}
                                                        className='mt-2'

                                                    />

                                                    {errors.return_shere_employeeID && (
                                                        <Typography color="error" variant="body2" sx={"marginTop: '10px'"}>
                                                            {errors.return_shere_employeeID}
                                                        </Typography>
                                                    )}

                                                </Grid>
                                            )}
                                        </Grid>

                                    </Grid>

                                    <Grid item md={6} sm={12} xs={12} className='px-6'>
                                        <Grid item md={12} sm={12} xs={12}  >
                                            <Approval
                                                permission={permission}
                                                handlePermissionChange={handlePermissionChange}
                                                formData={formData}
                                                handleFormChange={handleFormChange}
                                                errors={errors}
                                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                                module_id='18'
                                                approvar_user={currentUserApprovalHistory[0].approvar_user}
                                                approval_leavel={currentUserApprovalHistory[0].approval_leavel}
                                            />
                                        </Grid>

                                    </Grid>
                                </>
                            )
                        }

                    </Grid >
                </form >
            </Box >
        </Box >
    )
}

export default VehicleRequirementSlip;
