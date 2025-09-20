'use client'

/* MUI Imports */
import { useState, useEffect } from 'react';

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

import Link from '@components/Link';
import DynamicDatePicker from '@/components/date-picker/datePicker'
import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'
import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

const VehicleRequirementSlip = ({ applicationDeteils, approvalHistory, approval_id, vehicleTypes }) => {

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
        vehicle_no: applicationDeteils[0].vehicle_no || '',
        vehicle_type_id: applicationDeteils[0].vehicle_type_id || '',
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

    const formatDate = (date) => {
        if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
            return date; // Already in correct format
        } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
            return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
        } else {
            return null; // Handle invalid dates gracefully
        }
    };

    const formatDateTime = (date) => {
        if (dayjs(date, 'YYYY-MM-DD HH:mm:ss', true).isValid()) {
            return date; // Already in correct format
        } else if (dayjs(date, 'DD-MM-YYYY HH:mm:ss', true).isValid()) {
            return dayjs(date, 'DD-MM-YYYY HH:mm:ss').format('YYYY-MM-DD HH:mm:ss'); // Convert to correct format
        } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
            return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD HH:mm:ss'); // Convert date without time
        } else {
            return null; // Handle invalid dates gracefully
        }
    };

    const handleInput = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.vehicle_no) {
            newErrors.vehicle_no = 'Vehicle Number is required.'
        }

        if (!formData.vehicle_type_id) {
            newErrors.vehicle_type_id = 'Vehicle Status is required.'
        }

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
        if (!validateForm()) return
        formData.employee_id = UserName;
        formData.module_id = 18;
        formData.userBusinessUnitId = userBusinessUnitId;
        formData.journy_date = formatDate(formData.journy_date);
        formData.journy_start_on = formatDateTime(formData.journy_start_on);
        formData.return_journy_date = formatDate(formData.return_journy_date);
        formData.return_journy_start_on = formatDateTime(formData.return_journy_start_on);

        try {
            setLoading(true);
            const response = await axios.post("/api/self-service/vehicle-requirement/approval/approve-reject", formData);

            setSuccessMessage('')
            setErrorMessage('')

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
                                </>
                            )
                        }


                        {/*===========Details of Submission============*/}

                        {currentUserApprovalHistory[0]?.is_approved != "1" && (
                            <>
                                <Grid item md={4} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                    <TextField sx={{ marginTop: 3 }} name="vehicle_no" fullWidth
                                        autoComplete='off' value={formData.vehicle_no} onChange={(e) => handleInput("vehicle_no", e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            )

                                        }} inputProps={{ readOnly: true }}
                                        error={!!errors.vehicle_no}
                                        helperText={errors.vehicle_no}
                                    />
                                </Grid>
                                <Grid item md={4} sm={12} xs={12} >
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Status</FormLabel>
                                    <FormControl fullWidth className='mt-3'>
                                        <InputLabel id='permission-label'>Vehicle Status </InputLabel>
                                        <Select

                                            value={formData.vehicle_type_id}
                                            label='Purpose'
                                            onChange={(e) => {
                                                handleFormChange('vehicle_type_id', e.target.value);
                                            }}
                                            InputLabel={{
                                                shrink: true,
                                            }}

                                            inputProps={{ readOnly: true }}
                                        >
                                            <MenuItem key='0' value=''>Select One</MenuItem>
                                            {vehicleTypes.map((vehicleType, index) => (
                                                <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                            ))}



                                        </Select>

                                    </FormControl>
                                </Grid>

                            </>
                        )}


                        {/*===========Approval Section============*/}

                        <Grid item md={12} sm={12} xs={12} className='mt-5'>
                            <Divider><Typography color="secondary" className='font-medium text-lg text-slate-900'>Approval of Vehicle Application</Typography></Divider>
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <Grid container spacing={2} className='p-6 border rounded mt-5'>
                                <Grid item md={12} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                    <TextField
                                        sx={{ marginTop: 3 }}
                                        name="vehicle_no"
                                        fullWidth
                                        autoComplete='off'
                                        value={
                                            formData.journy_start_status === 0
                                                ? formData.journy_vehicle_no
                                                : formData.return_vehicle_no
                                        }
                                        onChange={(e) => handleInput(e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            )
                                        }}
                                        required
                                        error={!!errors.vehicle_no}
                                        helperText={errors.vehicle_no}
                                    />

                                </Grid>
                                <Grid item md={12} sm={12} xs={12} className='mt-5 mb-6 ' >
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Status</FormLabel>
                                    <FormControl fullWidth className='mt-3'>
                                        <InputLabel id='permission-label'>Vehicle Status </InputLabel>
                                        <Select

                                            value={
                                                formData.journy_start_status === 0 ? formData.journy_vehicle_no : formData.return_vehicle_type_id}
                                            label='Purpose'
                                            onChange={(e) => {
                                                handleFormChange(e.target.value);
                                            }}
                                            InputLabel={{
                                                shrink: true,
                                            }}

                                            required
                                        >
                                            <MenuItem key='0' value=''>Select One</MenuItem>
                                            {vehicleTypes.map((vehicleType, index) => (
                                                <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                            ))}



                                        </Select>

                                    </FormControl>
                                </Grid>
                            </Grid>

                        </Grid>
                        <Grid item md={6} sm={12} xs={12} className='px-6'>
                            <Grid item md={12} sm={12} xs={12}  >
                                < Approval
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



                    </Grid >
                </form >
            </Box >
        </Box >
    )
}

export default VehicleRequirementSlip;
