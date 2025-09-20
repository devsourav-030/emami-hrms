'use client';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';

import { TextField, Button, Grid, Typography, Box, FormLabel, Divider, Card, CardContent, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import axios from 'axios';

import dayjs from 'dayjs';

import { styled } from '@mui/material/styles';

import { executeInTheNextEventLoopTick } from '@mui/x-date-pickers/internals';

import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

import DynamicDatePicker from '@/components/date-picker/datePicker'

const SectionHeader = ({ children }) => (
    <Typography variant="h6" gutterBottom className="mt-4 font-semibold sm:text-base md:text-xl text-primary">
        {children}
    </Typography>
);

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

const TravelExpenseForm = ({ applicationDeteils,
    travelDetailsData,
    travelDetailsFilesData,
    boardingLodgingData,
    boardingLodgingFilesData,
    conveyanceData,
    conveyanceFilesData,
    miscellaneousData,
    miscellaneousFilesData,
    approvalHistory, approval_id, journyModes, subModeDataOprtions }) => {
    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const [usefullname, setuserFullName] = useState('');
    const [useremployeecode, setuserEmployeeCode] = useState('');
    const [ReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
    const [userJobTitle, setuserJobTitle] = useState('');
    const [errormessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState("");
    const [travellingfile, settravellingfile] = useState("")
    const [boardinglodgingfile, setboardinglodgingfile] = useState("")
    const [conveyancefile, setconveyancefile] = useState("")
    const [miscellaneousfile, setmiscellaneousfile] = useState("")
    const [travelDetailsSuccessMessage, settravelDetailsSuccessMessage] = useState("")
    const [boardingLodgingSuccessMessage, setboardingLodgingSuccessMessage] = useState("")
    const [conveyanceSuccessMessage, setconveyanceSuccessMessage] = useState("")
    const [miscellaneousSuccessMessage, setmiscellaneousSuccessMessage] = useState("")
    const [travelDetailsErrorMessage, settravelDetailsErrorMessage] = useState("")
    const [boardingLodgingErrorMessage, setboardingLodgingErrorMessage] = useState("")
    const [conveyanceErrorMessage, setconveyanceErrorMessage] = useState("")
    const [miscellaneousErrorMessage, setmiscellaneousErrorMessage] = useState("")
    const [username, setusername] = useState("")
    const [userHrHead, setuserHrHead] = useState("")
    const [formsucces, setformsucces] = useState("")
    const [travelDetailsindex, settravelDetailsindex] = useState("")
    const [boardinglodgingindex, setboardinglodgingindex] = useState("")
    const [conveyanceindex, setconveyanceindex] = useState("")
    const [miscellaneousindex, setmiscellaneousindex] = useState("")
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [loading, setLoading] = useState(false);
    const [currentTab, setCurrentTab] = React.useState(0);
    const [permission, setPermission] = useState('')
    const [errors, setErrors] = useState({})
    const [journy_mode_id, setjourny_mode_id] = useState(0);
    const [journy_sub_mode_id, setjourny_sub_mode_id] = useState(0);
    const [subModeOprtions, setsubModeOprtions] = useState(subModeDataOprtions);
    const filePath = `/upload/travellingExpensesFiles/`

    const handleModeChange = async (e, section, index) => {
        handleChange(e, section, index);
        setsubModeOprtions([]);
        const selectedModeId = e.target.value;

        setjourny_sub_mode_id(selectedModeId);

        if (!selectedModeId) {
            // Clear subModes if no mode is selected
            setsubModeOprtions([]);
            setjourny_sub_mode_id(selectedModeId);

            return;
        }

        try {
            // Call the API to get journey sub modes based on the selected mode id
            const response = await axios.post(`/api/get-submode-of-journey`, { jour_type_id: selectedModeId });

            if (response.status === 200) {
                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.jour_type_id,
                        ta_per_km: item.ta_per_km,
                        label: item.journy_type_name
                    }))
                    : []

                setsubModeOprtions(mappedData);
            } else {
                setsubModeOprtions([]);
            }
        } catch (error) {
            console.error("Error fetching journey sub modes", error);
            setsubModeOprtions([]);
        }
    };

    const handleSubModeChange = (e, section, index) => {
        // Update the form field as usual
        handleChange(e, section, index);
        const selectedSubModeId = e.target.value;

        if (!selectedSubModeId) return;

        // Find the sub mode option based on the selected id
        const selectedSubMode = subModeOprtions.find(
            (sub) => Number(sub.id) === Number(selectedSubModeId)
        );

        if (selectedSubMode) {
            // Save the ta_per_km into the corresponding travelDetails row
            setFormData((prev) => {
                const updatedDetails = [...prev.travelDetails];

                updatedDetails[index].ta_per_km = selectedSubMode.ta_per_km;

                // If km_run is already entered, recalc amount
                const kmRun = Number(updatedDetails[index].km_run || 0);

                if (kmRun > 0) {
                    updatedDetails[index].amount = selectedSubMode.ta_per_km * kmRun;
                }


                return { ...prev, travelDetails: updatedDetails };
            });
        }
    };

    useEffect(() => {
        setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
        setuserEmployeeCode(token.username);
        setuserJobTitle(token.userJobTitle);
        setuserReportingSAPEmpId(token.userReportingSAPEmpId)
        setusername(token.username)
        setuserHrHead(token.userHrHead)
    }, [])


    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const InitData = {
        from_date: dayjs(applicationDeteils[0].from_date).format("DD-MM-YYYY"),
        to_date: dayjs(applicationDeteils[0].to_date).format("DD-MM-YYYY"),
        total_duration: applicationDeteils[0].total_duration,

        travelDetails: travelDetailsData.map(TravellItem => {
            const filesForTrav = travelDetailsFilesData.find(
                fileGroup => fileGroup.travell_detaiils_id === TravellItem.travell_detaiils_id
            );

            return {
                from: TravellItem.from_place,
                to: TravellItem.to_place,
                journeyDate: dayjs(TravellItem.journey_date).format("DD-MM-YYYY"),
                modeClass: TravellItem.mode_class,
                fare: TravellItem.fare,
                amount: TravellItem.amount,
                journy_mode_id: TravellItem.journy_mode_id,
                journy_sub_mode_id: TravellItem.journy_sub_mode_id,
                km_run: TravellItem.km_run,
                travellingfile: '',  // For new uploads
                travellingOLDfile: filesForTrav ? filesForTrav.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        boardingLodging: boardingLodgingData.map(boardItem => {
            const filesForBoard = boardingLodgingFilesData.find(
                fileGroup => fileGroup.boarding_id === boardItem.boarding_id
            );

            return {
                place: boardItem.place,
                duration: boardItem.duration,
                withSupporting: boardItem.supporting_amount,
                withoutSupporting: boardItem.without_supporting_amount,
                boardinglodgingfile: '',  // For new uploads
                boardinglodgingOLDfile: filesForBoard ? filesForBoard.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        conveyance: conveyanceData.map(convItem => {
            const filesForConv = conveyanceFilesData.find(
                fileGroup => fileGroup.conveyance_id === convItem.conveyance_id
            );

            return {
                source_place: convItem.source_place,
                destination_place: convItem.destination_place,
                expenses: convItem.expenses,
                conveyancefile: '',  // For new uploads
                conveyanceOLDfile: filesForConv ? filesForConv.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        miscellaneous: miscellaneousData.map(miscItem => {
            const filesForMisc = miscellaneousFilesData.find(
                fileGroup => fileGroup.miscellaneous_id === miscItem.miscellaneous_id
            );

            return {
                miscellaneousamount: miscItem.mesc_amount,
                miscellaneousfile: '',  // For new uploads
                miscellaneousOLDfile: filesForMisc ? filesForMisc.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        total_amount: applicationDeteils[0].total_amount,
        travell_exp_id: applicationDeteils[0].travell_exp_id,
        permission: '',
        reason: ' ',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        user_objection_comment: applicationDeteils[0].user_objection_comment,

    };

    const [formData, setFormData] = useState(InitData);

    useEffect(() => {
        if (formData.from_date && formData.to_date) {
            // Calculate the duration using dayjs
            const duration = dayjs(formData.to_date, "DD-MM-YYYY").diff(dayjs(formData.from_date, "DD-MM-YYYY"), 'day') + 1;

            setFormData(prev => ({ ...prev, total_duration: duration }));
        } else {
            setFormData(prev => ({ ...prev, total_duration: '' }));
        }
    }, [formData.from_date, formData.to_date]);


    const updateDates = (data) => {
        return {
            ...data,
            from_date: data.from_date ? dayjs(data.from_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
            to_date: data.to_date ? dayjs(data.to_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
            journy_date: data.journy_date ? dayjs(data.journy_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
            travelDetails: data.travelDetails.map(item => ({
                ...item,
                journeyDate: item.journeyDate ? dayjs(item.journeyDate, "DD-MM-YYYY").format("YYYY-MM-DD") : ""
            }))
        };
    };

    // Handle form field changes
    const handleChange = (e, section, index = null) => {
        const { name, value } = e.target;

        // Set the index for different sections as in your original code.
        settravelDetailsindex(index);
        setboardinglodgingindex(index);
        setconveyanceindex(index);
        setmiscellaneousindex(index);

        if (section === 'travelDetails' && index !== null) {
            setFormData((prev) => {
                const updatedDetails = [...prev.travelDetails];

                updatedDetails[index][name] = value;


                // If the changed field is km_run, update the amount using ta_per_km
                if (name === 'km_run') {
                    const kmRun = Number(value);
                    const taPerKm = Number(updatedDetails[index].ta_per_km || 0);

                    updatedDetails[index].amount = taPerKm * kmRun;
                }

                return { ...prev, travelDetails: updatedDetails };
            });
        } else if (section === 'miscellaneous') {
            setFormData((prev) => {
                const updatedMisc = [...prev[section]];

                updatedMisc[index][name] = value;

                return { ...prev, [section]: updatedMisc };
            });
        } else if (index !== null) {
            setFormData((prev) => {
                const updatedSection = [...prev[section]];

                updatedSection[index][name] = value;

                return { ...prev, [section]: updatedSection };
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // Add new row for Travel Details, Boarding & Lodging, Conveyance, or Miscellaneous
    const addRow = (section) => {
        setFormData((prev) => {
            const updatedSection = [...prev[section]];

            if (section === 'travelDetails') {
                updatedSection.push({ from: '', to: '', journeyDate: '', modeClass: '', fare: '', amount: '', journy_mode_id: '', journy_sub_mode_id: '', km_run: '', travellingfile: '' });
            } else if (section === 'boardingLodging') {
                updatedSection.push({ place: '', duration: '', withSupporting: '', withoutSupporting: '', boardinglodgingfile: '' });
            } else if (section === 'conveyance') {
                updatedSection.push({ source_place: '', destination_place: '', expenses: '', conveyancefile: '' });
            } else if (section === 'miscellaneous') {
                updatedSection.push({ miscellaneousamount: '', miscellaneousfile: '' });
            }


            return { ...prev, [section]: updatedSection };
        });
    };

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setSuccessMessage('')
        setErrorMessage('')

        try {
            setLoading(true);
            const response = await axios.post("/api/self-service/travelling-expenses/approval/approve-reject", formData);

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


    const handleclick = (section, index, fileName) => {
        handleRemoveFile(section, index, fileName);
    };



    if (loading) {
        return <Loader />;
    }

    return (
        <Card className='md:m-5 sm:mx-0 md:p-5 sm:p-2'>
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Travelling Expenses - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
            <CardContent>

                <Typography variant="h5" gutterBottom className="mb-5 font-bold text-primary text-xl">
                    Travelling Expenses Bill
                </Typography>
                <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
                <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
                <Box component="form" onSubmit={handleSubmit} className='border md:px-10 px-4 py-6  rounded-md bg-white'>
                    <SectionHeader>Employee Details</SectionHeader>
                    <Grid container spacing={5}>

                        {/* Employee Details */}
                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                            <Divider component="div" />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Name</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Name of Employee" name="name" value={usefullname} fullWidth
                                autoComplete='off' inputProps={{ readOnly: true }} required />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Designation" name="designation" value={userJobTitle} fullWidth
                                autoComplete='off' inputProps={{ readOnly: true }} required />
                        </Grid>

                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker

                                    // defaultValue="2023-12-19"
                                    name='from_date'
                                    label="From Date"

                                    value={formData.from_date}
                                    defaultValue={formData.from_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                    onChange={(e) => handleChange(e, 'from_date', null)}
                                    required
                                />
                            </Box>
                        </Grid>

                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To Date</FormLabel>

                            <Box className='mt-3'>
                                <DynamicDatePicker

                                    // defaultValue="2023-12-19"
                                    name='to_date'
                                    label="To Date"
                                    onChange={(e) => handleChange(e, 'to_date', null)}
                                    value={formData.to_date}
                                    defaultValue={formData.to_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration (Days)</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Duration (Days)" fullWidth
                                autoComplete='off'
                                value={formData.total_duration}
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                        </Grid>

                        {/* Travel Details */}
                        <Grid item xs={12} spacing={4}>
                            <SectionHeader>Destination Details</SectionHeader>
                            <Grid container spacing={5}>
                                {formData.travelDetails.map((travel, index) => (
                                    <React.Fragment key={index}>
                                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                                            <Divider component="div" />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="From" name="from" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.from}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="To" name="to" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.to}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Date </FormLabel>
                                            <Box className='mt-3'>
                                                <DynamicDatePicker
                                                    name='journeyDate'
                                                    label="Journey Date"
                                                    onChange={(e) => handleChange(e, 'travelDetails', index)}
                                                    required
                                                    value={travel.journeyDate}
                                                    defaultValue={travel.journeyDate}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                                />
                                            </Box>
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2' sx={{ display: 'none' }}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode & Class</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Mode & Class" name="modeClass" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.modeClass}
                                                inputProps={{ readOnly: true }} />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode Of Journey</FormLabel>
                                            <FormControl fullWidth className='mt-3'>
                                                <InputLabel id='permission-label'>Journey Type</InputLabel>
                                                <Select
                                                    name="journy_mode_id"
                                                    value={travel.journy_mode_id}
                                                    label='journy Type'
                                                    onChange={(e) => {

                                                        handleModeChange(e, 'travelDetails', index)
                                                    }}
                                                    InputLabel={{
                                                        shrink: true,
                                                    }}
                                                    required
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                                >
                                                    <MenuItem key='0' value=''>Select One</MenuItem>

                                                    {journyModes.map((jm, index) => (
                                                        <MenuItem key={index} value={jm.id}>{jm.label}</MenuItem>
                                                    ))}


                                                </Select>
                                            </FormControl>

                                        </Grid>

                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Class Of Journey | Vehicle Type</FormLabel>
                                            <FormControl fullWidth className='mt-3'>
                                                <InputLabel id='permission-label'>Class Of Journy</InputLabel>
                                                <Select
                                                    name="journy_sub_mode_id"
                                                    value={travel.journy_sub_mode_id}
                                                    label='Class Of Journy'
                                                    onChange={(e) => {
                                                        handleSubModeChange(e, 'travelDetails', index);
                                                    }}
                                                    InputLabel={{
                                                        shrink: true,
                                                    }}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                                    required
                                                >
                                                    <MenuItem key='0' value=''>Select One</MenuItem>
                                                    {subModeOprtions.map((jm2, index) => (
                                                        <MenuItem key={index} value={jm2.id}>{jm2.label}</MenuItem>
                                                    ))}


                                                </Select>
                                            </FormControl>

                                        </Grid>
                                        {travel.journy_mode_id && Number(travel.journy_mode_id) === 4 ? (
                                            <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total KM</FormLabel>
                                                <TextField className='mt-3' label="Total KM" type='text' name="km_run" fullWidth
                                                    autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.km_run}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            </Grid>
                                        ) : (

                                            <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Fare</FormLabel>
                                                <TextField className='mt-3' label="Fare (₹)" type='number' name="fare" fullWidth
                                                    autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.fare}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{travel.farevalid}</Typography>
                                            </Grid>
                                        )}

                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Total Amount (₹)" type='number' name="amount" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.amount}
                                                inputProps={{ readOnly: travel.journy_mode_id && Number(travel.journy_mode_id) === 4 ? true : false }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{travel.amountvalid}</Typography>

                                        </Grid>
                                        {travelDetailsFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {travelDetailsFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>
                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
                                            <Grid item xs={12}>
                                                <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                                                    {formData.travelDetails[index].travellingfile &&
                                                        formData.travelDetails[index].travellingfile.map((file, idx) => (
                                                            <div key={idx}>
                                                                {file}
                                                                <span
                                                                    style={{ cursor: 'pointer', fontSize: '6px' }}
                                                                    onClick={() => handleclick("travelDetails", index, file)}
                                                                >
                                                                    <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                                                                </span>
                                                            </div>
                                                        ))
                                                    }
                                                </Typography>
                                                <Button
                                                    component="label"
                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className='ri-upload-cloud-2-line' />}
                                                >
                                                    Upload files
                                                    <VisuallyHiddenInput
                                                        type="file"
                                                        name='travellingfile'
                                                        onChange={(e) => handleFileChangetraveldetails(e, index)}
                                                        accept="application/pdf,image/png, image/jpg, image/jpeg"
                                                    />
                                                </Button>
                                                <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file (Max 1MB)</div>
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                                                    {travelDetailsErrorMessage}
                                                </Typography>

                                            </Grid>
                                        )}
                                    </React.Fragment>

                                ))}

                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('travelDetails')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {
                                        formData.travelDetails.length > 1 ? <Button
                                            type="button"
                                            variant="outlined"
                                            color="secondary"
                                            onClick={() => removeRow('travelDetails')}
                                            className='mt-4 ml-2'
                                        > <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry  </Button> : ""

                                    }

                                </Box>
                            )}
                        </Grid>

                        {/* Boarding & Lodging */}
                        <Grid item xs={12}>
                            <SectionHeader>Boarding & Lodging</SectionHeader>
                            <Grid container spacing={5}>
                                {formData.boardingLodging.map((boarding, index) => (
                                    <React.Fragment key={index}>
                                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                                            <Divider component="div" />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Place" name="place" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.place}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration of Stay</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Duration of Stay" name="duration" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.duration}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>With Supporting (₹)</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="With Supporting (₹)" type='number' name="withSupporting" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.withSupporting}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boarding.withSupportingvalid}</Typography>
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Without Supporting (₹)</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Without Supporting (₹)" type='number' name="withoutSupporting" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.withoutSupporting}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boarding.withoutSupportingvalid}</Typography>
                                        </Grid>
                                        {boardingLodgingFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {boardingLodgingFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>
                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
                                            <Grid item xs={12}>
                                                <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                                                    {formData.boardingLodging[index].boardinglodgingfile &&
                                                        formData.boardingLodging[index].boardinglodgingfile.map((file, idx) => (
                                                            <div key={idx}>
                                                                {file}
                                                                <span
                                                                    style={{ cursor: 'pointer', fontSize: '6px' }}
                                                                    onClick={() => handleclick("boardingLodging", index, file)}
                                                                >
                                                                    <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                                                                </span>
                                                            </div>
                                                        ))
                                                    }
                                                </Typography>
                                                <Button
                                                    component="label"

                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className='ri-upload-cloud-2-line' />}
                                                >
                                                    Upload files
                                                    <VisuallyHiddenInput
                                                        type="file"
                                                        onChange={(e) => handleFileChangeboardinglodging(e, index)}
                                                        accept="application/pdf,image/png, image/jpg, image/jpeg"


                                                    />
                                                </Button>
                                                <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boardingLodgingErrorMessage}</Typography>

                                            </Grid>
                                        )}
                                    </React.Fragment>
                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('boardingLodging')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {formData.boardingLodging.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="outlined"
                                            color="secondary"
                                            onClick={() => removeRow('boardingLodging')}
                                            className='mt-4 ml-2'
                                        >
                                            <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                                        </Button>
                                    )}
                                </Box>
                            )}
                        </Grid>

                        {/* Conveyance */}
                        <Grid item xs={12}>
                            <SectionHeader>Conveyance</SectionHeader>
                            <Grid container spacing={5}>
                                {formData.conveyance.map((conv, index) => (
                                    <React.Fragment key={index}>
                                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                                            <Divider component="div" />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Place" name="place" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required value={conv.place}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Expenses (₹)</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Expenses (₹)" type='number' name="expenses" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required value={conv.expenses}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{conv.expensesvalid}</Typography>
                                        </Grid>
                                        {conveyanceFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {conveyanceFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>

                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
                                            <Grid item xs={12}>
                                                <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                                                    {formData.conveyance[index].conveyancefile &&
                                                        formData.conveyance[index].conveyancefile.map((file, idx) => (
                                                            <div key={idx}>
                                                                {file}
                                                                <span
                                                                    style={{ cursor: 'pointer', fontSize: '6px' }}
                                                                    onClick={() => handleclick("conveyance", index, file)}
                                                                >
                                                                    <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                                                                </span>
                                                            </div>
                                                        ))
                                                    }
                                                </Typography>
                                                <Button
                                                    component="label"

                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className='ri-upload-cloud-2-line' />}
                                                >
                                                    Upload files
                                                    <VisuallyHiddenInput
                                                        type="file"
                                                        onChange={(e) => handleFileChangeconveyance(e, index)}
                                                        accept="application/pdf,image/png, image/jpg, image/jpeg"
                                                        multiple

                                                    />
                                                </Button>
                                                <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{conveyanceErrorMessage}</Typography>

                                            </Grid>
                                        )}
                                    </React.Fragment>
                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('conveyance')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {
                                        formData.conveyance.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="outlined"
                                                color="secondary"
                                                onClick={() => removeRow('conveyance')}
                                                disabled={formData.conveyance.length === 1}
                                                className='mt-4 ml-2'
                                            >
                                                <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                                            </Button>
                                        )
                                    }


                                </Box>
                            )}
                        </Grid>

                        {/* Miscellaneous */}
                        <Grid item xs={12}>
                            <SectionHeader>Miscellaneous</SectionHeader>
                            <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                                <Divider component="div" />
                            </Grid>
                            <Grid container spacing={5}>
                                {formData.miscellaneous.map((misc, index) => (

                                    < Grid item xs={12} key={index} >
                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Miscellaneous</FormLabel>
                                        <TextField InputLabelProps={{ shrink: true }} className='mt-3'
                                            label={`Miscellaneous ${index + 1}`}
                                            fullWidth
                                            autoComplete='off'
                                            type='number'
                                            name="miscellaneousamount"
                                            onChange={(e) => handleChange(e, 'miscellaneous', index)}
                                            value={misc.miscellaneousamount}
                                            inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                            required />
                                        <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{misc.miscellaneousamountvalid}</Typography>
                                        {miscellaneousFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {miscellaneousFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>

                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
                                            <Grid item xs={12} className='mt-2 mb-3'>
                                                <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                                                    {formData.miscellaneous[index].miscellaneousfile &&
                                                        formData.miscellaneous[index].miscellaneousfile.map((file, idx) => (
                                                            <div key={idx}>
                                                                {file}
                                                                <span
                                                                    style={{ cursor: 'pointer', fontSize: '6px' }}
                                                                    onClick={() => handleclick("miscellaneous", index, file)}
                                                                >
                                                                    <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                                                                </span>
                                                            </div>
                                                        ))
                                                    }
                                                </Typography>
                                                <Button
                                                    component="label"

                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className='ri-upload-cloud-2-line' />}
                                                >
                                                    Upload files
                                                    <VisuallyHiddenInput

                                                        type="file"
                                                        onChange={(e) => handleFileChangemiscellaneous(e, index)}
                                                        multiple
                                                        accept="application/pdf,image/png, image/jpg, image/jpeg"

                                                    />

                                                </Button>
                                                <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{miscellaneousErrorMessage}</Typography>

                                            </Grid>
                                        )}
                                    </Grid>

                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end mb-6'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('miscellaneous')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {
                                        formData.miscellaneous.length > 1 && (
                                            <Button
                                                type="button" variant="outlined"
                                                color="secondary"
                                                onClick={() => removeRow('miscellaneous')}
                                                disabled={formData.miscellaneous.length === 1}
                                                className='mt-4 ml-2'
                                            >
                                                <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                                            </Button>
                                        )
                                    }

                                </Box>
                            )}

                        </Grid>

                        {/* Total Amount */}
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount (₹)</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="" type='number' name="total_amount" fullWidth
                                autoComplete='off' onChange={(e) => handleChange(e, 'total_amount', null)} required
                                value={formData.total_amount}
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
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
                </Box>
            </CardContent>
        </Card >
    );
};

export default TravelExpenseForm;
