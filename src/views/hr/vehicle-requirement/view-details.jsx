'use client'

/* MUI Imports */
import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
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

const VehicleRequirementSlip = ({ applicationDeteils, approvalHistory, vehicleTypes, Employees }) => {
    const router = useRouter()

    const initialData = {
        purpose: applicationDeteils[0].purpose,
        visitor_number: applicationDeteils[0].visitor_number,
        journy_date: dayjs(applicationDeteils[0].journy_date).format("DD-MM-YYYY"),
        journy_start_on: dayjs(applicationDeteils[0].journy_start_on).format("DD-MM-YYYY HH:mm:ss"),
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
        journy_start_status: applicationDeteils[0].journy_start_status,
        journy_vehicle_no: applicationDeteils[0].journy_vehicle_no || '',
        journy_vehicle_type_id: applicationDeteils[0].journy_vehicle_type_id || '',
        return_journy_status: applicationDeteils[0].return_journy_status,
        return_vehicle_no: applicationDeteils[0].return_vehicle_no || '',
        return_vehicle_type_id: applicationDeteils[0].return_vehicle_type_id || '',
        journy_driverPhoneNo: applicationDeteils[0].journy_driverPhoneNo || '',
        return_driverPhoneNo: applicationDeteils[0].return_driverPhoneNo || '',
        journy_shere_employeeID: applicationDeteils[0].journy_shere_employeeID || '',
        return_shere_employeeID: applicationDeteils[0].return_shere_employeeID || '',

    }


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
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    useEffect(() => {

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

        // Validate Purpose
        if (!formData.purpose || !formData.purpose.trim()) {
            newErrors.purpose = "Purpose is required.";
        }

        // Validate Visitor Number (Onward)
        if (!formData.visitor_number || formData.visitor_number <= 0) {
            newErrors.visitor_number = "Number of passengers is required.";
        }

        // Validate Journey Date (Onward)
        if (!formData.journy_date) {
            newErrors.journy_date = "Journey date is required.";
        }

        // Validate Journey Start Time (Onward)
        if (!formData.journy_start_on) {
            newErrors.journy_start_on = "Journey start time is required.";
        }

        // // Validate Train Number (Onward)
        // if (!formData.train_number || formData.train_number <= 0) {
        //   newErrors.train_number = "Train number is required.";
        // }

        // Validate Pickup Location (Onward)
        if (!formData.starting_from || !formData.starting_from.trim()) {
            newErrors.starting_from = "Pickup location is required.";
        }

        // Validate Drop Location (Onward)
        if (!formData.destination_to || !formData.destination_to.trim()) {
            newErrors.destination_to = "Drop location is required.";
        }

        // Validate Visitor Number (Return)
        if (!formData.return_visitor_number || formData.return_visitor_number <= 0) {
            newErrors.return_visitor_number = "Number of return passengers is required.";
        }

        // Validate Journey Date (Return)
        if (!formData.return_journy_date) {
            newErrors.return_journy_date = "Return journey date is required.";
        }

        // Validate Journey Start Time (Return)
        if (!formData.return_journy_start_on) {
            newErrors.return_journy_start_on = "Return journey start time is required.";
        }

        // // Validate Train Number (Return)
        // if (!formData.return_train_number || formData.return_train_number <= 0) {
        //   newErrors.return_train_number = "Return train number is required.";
        // }

        // Validate Pickup Location (Return)
        if (!formData.return_starting_from || !formData.return_starting_from.trim()) {
            newErrors.return_starting_from = "Return pickup location is required.";
        }

        // Validate Drop Location (Return)
        if (!formData.return_destination_to || !formData.return_destination_to.trim()) {
            newErrors.return_destination_to = "Return drop location is required.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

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

    const handleSubmit = async (e) => {

        e.preventDefault();
        if (!validateForm()) return

        formData.journy_date = formatDate(formData.journy_date);
        formData.journy_start_on = formatDateTime(formData.journy_start_on);
        formData.return_journy_date = formatDate(formData.return_journy_date);
        formData.return_journy_start_on = formatDateTime(formData.return_journy_start_on);
        formData.userBusinessUnitId = token.userBusinessUnitId;
        formData.module_id = 18;

        try {
            setLoading(true);
            const response = await axios.post("/api/self-service/vehicle-requirement/update-review", formData);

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
        <Card className='my-10 mx-auto p-5  '>
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Vehicle Requirement - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between ml-5'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    Vehicle Requirement
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
                {/* Form Section */}
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='p-5'>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Emp Code</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='SAP ID'
                                value={token.userEmployeeID}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-id-card-line' />
                                        </InputAdornment>
                                    )
                                }}
                                className='mt-3'
                                autoComplete='off'
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
                            <TextField
                                fullWidth
                                placeholder='SAP ID'
                                value={UserName}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-info-card-line' />
                                        </InputAdornment>
                                    )
                                }}
                                className='mt-3'
                                autoComplete='off'
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="requester_name" fullWidth
                                autoComplete='off' value={userFullName} inputProps={{ readOnly: true }} InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-account-circle-2-line' />
                                        </InputAdornment>
                                    )
                                }} />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Designation</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="requester_designation" fullWidth
                                autoComplete='off' value={userJobTitle} inputProps={{ readOnly: true }} InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    )
                                }} />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="requester_designation" fullWidth
                                autoComplete='off' value={department} inputProps={{ readOnly: true }} InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    )
                                }} />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Contact No.</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="requester_contact" fullWidth
                                autoComplete='off' value={mobilenumber} inputProps={{ readOnly: true }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-contacts-book-3-line' />
                                        </InputAdornment>
                                    )
                                }} />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Purpose of Visit</FormLabel>

                            <FormControl fullWidth sx={{ marginTop: 3 }}>

                                <Select

                                    //label='purpose'
                                    value={formData.purpose}
                                    onChange={e => handleInput('purpose', e.target.value)}
                                >
                                    <MenuItem value='Personal'>Personal</MenuItem>
                                    <MenuItem value='Official'>Official</MenuItem>

                                </Select>
                            </FormControl>
                        </Grid>
                        {/*===========Details of Onward journey============*/}
                        <Grid item md={12} sm={12} xs={12} className='mt-5'>
                            <Divider><Typography color="secondary" className='font-medium'>Details of Onward journey</Typography></Divider>
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
                            <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="visitor_number" fullWidth
                                autoComplete='off' value={formData.visitor_number} onChange={(e) => handleInput("visitor_number", e.target.value > 0 ? e.target.value : "")}
                                InputProps={{
                                    readOnly: applicationDeteils[0]?.status != 5
                                }} required
                                error={!!errors.visitor_number}
                                helperText={errors.visitor_number}
                            />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

                            <Box className='mt-3'>
                                <DynamicDatePicker

                                    // defaultValue="2023-12-19"
                                    name='journy_date'
                                    label="Journy Date"
                                    value={formData.journy_date}
                                    defaultValue={formData.journy_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                    //inputProps={{ format: 'YYYY/MM/DD' }}
                                    onChange={(e) => handleInput("journy_date", e.target.value)}
                                    required
                                    error={!!errors.journy_date}
                                    helperText={errors.journy_date}
                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDateTimePicker

                                    // defaultValue="2023-12-19"
                                    name='journy_start_on'
                                    label="Journey Start Time"
                                    value={formData.journy_start_on}
                                    defaultValue={formData.journy_start_on}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    onChange={(e) => handleInput("journy_start_on", e.target.value)}
                                    required
                                    error={!!errors.journy_start_on}
                                    helperText={errors.journy_start_on}
                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
                            <TextField sx={{ marginTop: 3 }} type='text' name="train_number" fullWidth
                                autoComplete='off' value={formData.train_number} onChange={(e) => handleInput("train_number", e.target.value > 0 ? e.target.value : "")}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-train-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                error={!!errors.train_number}
                                helperText={errors.train_number}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="starting_from" fullWidth
                                autoComplete='off' value={formData.starting_from} onChange={(e) => handleInput("starting_from", e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-map-pin-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                error={!!errors.starting_from}
                                helperText={errors.starting_from}
                                required />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="destination_to" fullWidth
                                autoComplete='off' value={formData.destination_to} onChange={(e) => handleInput("destination_to", e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-map-pin-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }} required
                                error={!!errors.destination_to}
                                helperText={errors.destination_to}
                            />
                        </Grid>
                        {applicationDeteils[0]?.journy_start_status == "2" && (
                            <>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                    <TextField sx={{ marginTop: 3 }} name="journy_vehicle_no" fullWidth
                                        autoComplete='off' value={formData.journy_vehicle_no} onChange={(e) => handleInput("journy_vehicle_no", e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            ),
                                            readOnly: true,

                                        }} required
                                        error={!!errors.journy_vehicle_no}
                                        helperText={errors.journy_vehicle_no}
                                    />
                                </Grid>
                                <Grid item md={6} sm={12} xs={12} >
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Status</FormLabel>
                                    <FormControl fullWidth className='mt-3'>
                                        <InputLabel id='permission-label'></InputLabel>
                                        <Select

                                            value={formData.journy_vehicle_type_id}

                                            onChange={(e) => {
                                                handleInput('journy_vehicle_type_id', e.target.value);
                                            }}
                                            InputLabel={{
                                                shrink: true,
                                            }}

                                            readOnly={true}
                                        >
                                            <MenuItem key='0' value=''>Select One</MenuItem>
                                            {vehicleTypes.map((vehicleType, index) => (
                                                <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                            ))}



                                        </Select>

                                    </FormControl>
                                </Grid>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Driver Phone</FormLabel>
                                    <TextField sx={{ marginTop: 3 }} name="journy_driverPhoneNo" fullWidth
                                        autoComplete='off' value={formData.journy_driverPhoneNo} onChange={(e) => handleInput("journy_driverPhoneNo", e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            ),
                                            readOnly: true,

                                        }} required
                                        error={!!errors.journy_driverPhoneNo}
                                        helperText={errors.journy_driverPhoneNo}
                                    />
                                </Grid>
                                {formData.journy_vehicle_type_id == '2' && (
                                    <Grid item md={6} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }} >Share With </FormLabel>
                                        <Autocomplete
                                            disableCloseOnSelect
                                            id='combo-box-demo'
                                            options={Employees}
                                            getOptionLabel={option => option.label}
                                            value={Employees.find((Employees) => Employees.id === formData.journy_shere_employeeID) || null}
                                            onChange={(event, newValue) => handleFormChange('journy_shere_employeeID', newValue?.id || '')}
                                            renderInput={params => <TextField {...params} label='Share With' />}
                                            className='mt-3'
                                            disabled
                                        />


                                    </Grid>
                                )}

                            </>
                        )}

                        {applicationDeteils[0]?.journy_start_status == "2" ? (
                            <>
                                <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                    <Divider><Typography color="secondary" className='font-medium'>Approval Status of Onward journey</Typography></Divider>
                                </Grid>
                                <Grid item md={12} sm={12} xs={12} className='m-3 p-3 border border-gray-300 rounded-lg'>

                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status: </span>
                                        Approved
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status Time: </span>
                                        {dayjs(applicationDeteils[0].journy_approval_date).format('DD-MM-YYYY HH:mm:ss')}
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Comment: </span>
                                        {applicationDeteils[0].journy_user_comment}
                                    </Typography>

                                </Grid>
                            </>
                        ) : applicationDeteils[0]?.journy_start_status === "3" ? (
                            <>
                                <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                    <Divider><Typography color="secondary" className='font-medium'>Approval Status of Onward journey</Typography></Divider>
                                </Grid>
                                <Grid item md={12} sm={12} xs={12} className='m-3 p-3 border border-gray-300 rounded-lg'>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status: </span>
                                        Rejected
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status Time: </span>
                                        {dayjs(applicationDeteils[0].journy_approval_date).format('DD-MM-YYYY HH:mm:ss')}
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Comment: </span>
                                        {applicationDeteils[0].journy_user_comment}
                                    </Typography>
                                </Grid>
                            </>
                        ) : (<></>)}





                        {/*===========Details of Return journey============*/}
                        <Grid item md={12} sm={12} xs={12} className='mt-5'>
                            <Divider><Typography color="secondary" className='font-medium'>Details of Return journey</Typography></Divider>
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
                            <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="return_visitor_number" fullWidth
                                autoComplete='off' value={formData.return_visitor_number} onChange={(e) => handleInput("return_visitor_number", e.target.value > 0 ? e.target.value : "")}
                                required error={!!errors.return_visitor_number}
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                helperText={errors.return_visitor_number} />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

                            <Box className='mt-3'>
                                <DynamicDatePicker

                                    // defaultValue="2023-12-19"
                                    name='return_journy_date'
                                    label="Journy Date"
                                    value={formData.return_journy_date}
                                    error={!!errors.return_journy_date}
                                    helperText={errors.return_journy_date}
                                    defaultValue={formData.return_journy_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                    //inputProps={{ format: 'YYYY/MM/DD' }}
                                    onChange={(e) => handleInput("return_journy_date", e.target.value)}
                                    required
                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Arival Date & Time</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDateTimePicker
                                    name='return_journy_start_on'
                                    label="Journey Start Time"
                                    value={formData.return_journy_start_on}
                                    defaultValue={formData.return_journy_start_on}
                                    onChange={(e) => handleInput("return_journy_start_on", e.target.value)}
                                    required
                                    error={!!errors.return_journy_start_on}
                                    helperText={errors.return_journy_start_on}

                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
                            <TextField sx={{ marginTop: 3 }} type='text' name="return_train_number" fullWidth
                                autoComplete='off' value={formData.return_train_number} onChange={(e) => handleInput("return_train_number", e.target.value > 0 ? e.target.value : "")}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-train-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                error={!!errors.return_train_number}
                                helperText={errors.return_train_number}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="return_starting_from" fullWidth
                                autoComplete='off' value={formData.return_starting_from} onChange={(e) => handleInput("return_starting_from", e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-map-pin-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                error={!!errors.return_starting_from}
                                helperText={errors.return_starting_from}
                                required />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
                            <TextField sx={{ marginTop: 3 }} name="return_destination_to" fullWidth
                                autoComplete='off' value={formData.return_destination_to} onChange={(e) => handleInput("return_destination_to", e.target.value)}
                                InputLabelProps={{ shrink: true }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-map-pin-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                error={!!errors.return_destination_to}
                                helperText={errors.return_destination_to}
                                required />
                        </Grid>

                        {applicationDeteils[0]?.return_journy_status == "2" && (
                            <>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle No</FormLabel>
                                    <TextField sx={{ marginTop: 3 }} name="return_vehicle_no" fullWidth
                                        autoComplete='off' value={formData.return_vehicle_no} onChange={(e) => handleInput("return_vehicle_no", e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            ),
                                            readOnly: true,

                                        }} required
                                        error={!!errors.return_vehicle_no}
                                        helperText={errors.return_vehicle_no}
                                    />
                                </Grid>
                                <Grid item md={6} sm={12} xs={12} >
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vehicle Status</FormLabel>
                                    <FormControl fullWidth className='mt-3'>
                                        <InputLabel id='permission-label'> </InputLabel>
                                        <Select

                                            value={formData.return_vehicle_type_id}

                                            onChange={(e) => {
                                                handleInput('return_vehicle_type_id', e.target.value);
                                            }}
                                            InputLabel={{
                                                shrink: true,
                                            }}

                                            readOnly={true}
                                        >
                                            <MenuItem key='0' value=''>Select One</MenuItem>
                                            {vehicleTypes.map((vehicleType, index) => (
                                                <MenuItem key={index} value={vehicleType.id}>{vehicleType.label}</MenuItem>
                                            ))}



                                        </Select>

                                    </FormControl>
                                </Grid>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Driver Phone</FormLabel>
                                    <TextField sx={{ marginTop: 3 }} name="return_driverPhoneNo" fullWidth
                                        autoComplete='off' value={formData.return_driverPhoneNo} onChange={(e) => handleInput("return_driverPhoneNo", e.target.value)}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-info-card-line' />
                                                </InputAdornment>
                                            ),
                                            readOnly: true,

                                        }} required
                                        error={!!errors.return_driverPhoneNo}
                                        helperText={errors.return_driverPhoneNo}
                                    />
                                </Grid>
                                {formData.journy_vehicle_type_id == '2' && (
                                    <Grid item md={6} sm={12} xs={12}>
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}  >Share With </FormLabel>
                                        <Autocomplete

                                            disableCloseOnSelect
                                            id='combo-box-demo'
                                            options={Employees}
                                            getOptionLabel={option => option.label}
                                            value={Employees.find((Employees) => Employees.id === formData.return_shere_employeeID) || null}
                                            onChange={(event, newValue) => handleFormChange('return_shere_employeeID', newValue?.id || '')}
                                            renderInput={params => <TextField {...params} label='Share With' />}
                                            className='mt-3'
                                            disabled
                                        />


                                    </Grid>
                                )}

                            </>
                        )}
                        {applicationDeteils[0]?.return_journy_status == "2" ? (
                            <>
                                <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                    <Divider><Typography color="secondary" className='font-medium'>Approval Status of Return journey</Typography></Divider>
                                </Grid>
                                <Grid item md={12} sm={12} xs={12} className='m-3 p-3 border border-gray-300 rounded-lg'>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status: </span>
                                        Approved
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status Time: </span>
                                        {dayjs(applicationDeteils[0].return_approval_date).format('DD-MM-YYYY HH:mm:ss')}
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Comment: </span>
                                        {applicationDeteils[0].return_user_comment}
                                    </Typography>
                                </Grid>
                            </>
                        ) : applicationDeteils[0]?.return_journy_status === "3" ? (
                            <>
                                <Grid item md={12} sm={12} xs={12} className='mt-5'>
                                    <Divider><Typography color="secondary" className='font-medium'>Approval Status of Return journey</Typography></Divider>
                                </Grid>
                                <Grid item md={12} sm={12} xs={12} className='m-3 p-3 border border-gray-300 rounded-lg'>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status: </span>
                                        Rejected
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Status Time: </span>
                                        {dayjs(applicationDeteils[0].return_approval_date).format('DD-MM-YYYY HH:mm:ss')}
                                    </Typography>
                                    <Typography variant="body1" className="mb-2">
                                        <span className="font-semibold text-slate-800">Comment: </span>
                                        {applicationDeteils[0].return_user_comment}
                                    </Typography>
                                </Grid>
                            </>
                        ) : (<></>)}
                        {/*===========Details of Submission============*/}


                        <Grid item md={12} sm={12} xs={12} >

                            <PermissionTab approvalHistory={approvalHistory} />

                        </Grid>

                    </Grid >
                </form >
            </CardContent >
        </Card >
    )
}

export default VehicleRequirementSlip;
