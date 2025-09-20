'use client'

import { useState, useEffect } from 'react';
import * as React from 'react';

import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import { FormControl, Select, MenuItem, InputLabel } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';
import InputAdornment from '@mui/material/InputAdornment';

import dayjs from 'dayjs';

import DynamicDatePicker from '@/components/date-picker/datePicker'
import Loader from '@/components/loder';

const ApprisalPage = ({ apprisalMods, apprisalAccesser, employees, apprisalSubMods, aprconid, itemDetails }) => {

    const [userFullName, setuserFullName] = useState('');
    const [userEmployeeCode, setuserEmployeeCode] = useState('');
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState("");
    const [error, setError] = useState(false);
    const [username, setUsername] = useState("");
    const [userBusinessUnitId, setuserBusinessUnitId] = useState("");
    const [period, setperiod] = useState(apprisalSubMods);
    const [email, setemail] = useState("");
    const [mobilenumber, setMobilenumber] = useState("");
    const [designation, setDesignation] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});


    const [financialYearOptions, setFinancialYearOptions] = useState([]);


    const calculateFinancialYears = () => {
        const now = new Date();
        const currentYear = now.getFullYear();
        const month = now.getMonth(); // January is 0; April is 3
        let startYear;

        if (month >= 3) {
            startYear = currentYear;
        } else {
            startYear = currentYear - 1;
        }

        const years = [];

        for (let i = -1; i <= 1; i++) {
            const fromYear = startYear + i;
            const toYear = fromYear + 1;

            years.push({
                id: `${fromYear}-${String(toYear).slice(-2)}`,
                label: `${fromYear}-${String(toYear).slice(-2)}`
            });
        }

        return years;
    };

    const initialData = {
        financial_year: itemDetails[0].financial_year || '',
        apprisal_mode: itemDetails[0].apprisal_mode || '',
        period: itemDetails[0].period || '',
        apprisal_start: dayjs(itemDetails[0].apprisal_start).format("DD-MM-YYYY"),
        apprisal_end: dayjs(itemDetails[0].apprisal_end).format("DD-MM-YYYY"),
        one_approver_type: itemDetails[0].one_approver_type || '',
        two_approver_type: itemDetails[0].two_approver_type || '',
        apprisal_status: itemDetails[0].apprisal_status || '1',
        rattings: '1-5',
        aprconid: aprconid,
    };

    const [formData, setFormData] = useState(initialData);
    const token = JSON.parse(window.localStorage.getItem("tokenData"));

    useEffect(() => {
        const options = calculateFinancialYears();

        setFinancialYearOptions(options);
    }, []);

    // Generic function for updating fields (for both text fields and date pickers)
    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    // For date pickers, we use the same handler:
    const handleInput = (field, value) => {
        handleFormChange(field, value);
    };

    const fetchPeriods = async (apprisal_mode) => {
        try {
            const response = await axios.post('/api/settings/appraisal/get-child-apprisal-mode', { parrtent_id: apprisal_mode });
            const sections = response.data;

            setperiod([]);

            const formattedModes = sections.map(item => ({
                id: item.apprisal_mode_id,
                label: item.appraisal_name
            }));

            setperiod(formattedModes);
        } catch (error) {
            console.error('Error fetching section list:', error);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.financial_year || String(formData.financial_year).trim() === '') {
            newErrors.financial_year = 'Financial Year is required.';
        }

        if (!formData.apprisal_mode || String(formData.apprisal_mode).trim() === '') {
            newErrors.apprisal_mode = 'Apprisal Mode is required.';
        }

        if (!formData.period || String(formData.period).trim() === '') {
            newErrors.period = 'Period is required.';
        }


        if (!formData.one_approver_type || String(formData.one_approver_type).trim() === '') {
            newErrors.one_approver_type = 'One Approver Type is required.';
        }

        if (!formData.two_approver_type || String(formData.two_approver_type).trim() === '') {
            newErrors.two_approver_type = 'Two Approver Type is required.';
        }

        if (!formData.three_approver || String(formData.three_approver).trim() === '') {
            newErrors.three_approver = 'Three Approver is required.';
        }

        if (!formData.apprisal_status || String(formData.apprisal_status).trim() === '') {
            newErrors.apprisal_status = 'Apprisal Status is required.';
        }

        if (!formData.apprisal_start || String(formData.apprisal_start).trim() === '') {
            newErrors.apprisal_start = 'Apprisal Start Date is required.';
        }

        if (!formData.apprisal_end || String(formData.apprisal_end).trim() === '') {
            newErrors.apprisal_end = 'Apprisal End Date is required.';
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        // if (!validateForm()) return;

        const updateformData = {
            ...formData,
            apprisal_start: formatDate(formData.apprisal_start),
            apprisal_end: formatDate(formData.apprisal_end),
            employee_id: token.username,
        }

        try {
            setLoading(true);
            const response = await axios.post("/api/settings/appraisal/save", updateformData);

            setSuccessMessage('');
            setErrorMessage('');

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
        <Box className='mx-0'>
            <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
            <div style={{ color: "green", textAlign: "center" }}>{successmessage}</div>

            <form className='flex justify-center' onSubmit={handleSubmit}>
                <Grid container spacing={5} className='px-6 max-is-[1024px]'>
                    <Grid item xs={12}>
                        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}> Appraisal </Typography>
                    </Grid>

                    {/* Financial Year */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Financial Year</FormLabel>
                            <Select
                                value={formData.financial_year}
                                onChange={(e) => handleFormChange('financial_year', e.target.value)}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>
                                {financialYearOptions.map((fyo, index) => (
                                    <MenuItem key={index} value={fyo.id}>{fyo.label}</MenuItem>
                                ))}
                            </Select>
                            {errors.financial_year && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.financial_year}
                                </Typography>
                            )}
                        </FormControl>
                    </Grid>

                    {/* Appraisal Mode */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Appraisal Mode</FormLabel>
                            <Select
                                value={formData.apprisal_mode}
                                onChange={async (e) => {
                                    const selectedMode = e.target.value;

                                    handleFormChange('apprisal_mode', selectedMode);
                                    await fetchPeriods(selectedMode);
                                }}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>
                                {apprisalMods.map((apmode, index) => (
                                    <MenuItem key={index} value={apmode.id}>{apmode.label}</MenuItem>
                                ))}
                            </Select>
                            {errors.apprisal_mode && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.apprisal_mode}
                                </Typography>
                            )}
                        </FormControl>
                    </Grid>

                    {/* Period */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Period</FormLabel>
                            <Select
                                value={formData.period}
                                onChange={(e) => handleFormChange('period', e.target.value)}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>
                                {period.map((per, index) => (
                                    <MenuItem key={index} value={per.id}>{per.label}</MenuItem>
                                ))}
                            </Select>
                            {errors.period && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.period}
                                </Typography>
                            )}
                        </FormControl>
                    </Grid>

                    {/* Apprisal Status */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Apprisal Status</FormLabel>
                            <Select
                                value={formData.apprisal_status}
                                onChange={(e) => handleFormChange('apprisal_status', e.target.value)}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value='1'>Open</MenuItem>
                                <MenuItem key='1' value='2'>Close</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Apprisal Start Date */}
                    <Grid item md={6} sm={6} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Apprisal Start Date</FormLabel>
                        <Box className='mt-3'>
                            <DynamicDatePicker
                                name='apprisal_start'
                                label="Apprisal Start"
                                defaultValue={formData.apprisal_start}
                                onChange={e => handleFormChange('apprisal_start', e.target.value)}
                                inputProps={{ readOnly: true }}
                                minDays='0'
                            />
                            {errors.apprisal_start && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.apprisal_start}
                                </Typography>
                            )}
                        </Box>
                    </Grid>

                    {/* Apprisal End Date */}
                    <Grid item md={6} sm={6} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Apprisal End Date</FormLabel>
                        <Box className='mt-3'>
                            <DynamicDatePicker

                                // defaultValue="2023-12-19"
                                name='apprisal_end'
                                label="Apprisal End"
                                defaultValue={formData.apprisal_end}
                                onChange={e => handleFormChange('apprisal_end', e.target.value)}
                                inputProps={{ readOnly: true }}
                                minDays='0'
                            />
                            {errors.apprisal_end && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.apprisal_end}
                                </Typography>
                            )}
                        </Box>
                    </Grid>



                    {/* 1st Approver */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>1st Approvar</FormLabel>
                            <Select
                                value={formData.one_approver_type}
                                onChange={(e) => handleFormChange('one_approver_type', e.target.value)}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>
                                {apprisalAccesser.map((aaps, index) => (
                                    <MenuItem key={index} value={aaps.id}>{aaps.label}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        {errors.one_approver_type && (
                            <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                {errors.one_approver_type}
                            </Typography>
                        )}
                    </Grid>

                    {/* 2nd Approver */}
                    <Grid item md={6} sm={12} xs={12}>
                        <FormControl fullWidth>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>2nd Approvar</FormLabel>
                            <Select
                                value={formData.two_approver_type}
                                onChange={(e) => handleFormChange('two_approver_type', e.target.value)}
                                InputLabel={{ shrink: true }}
                                className='mt-2'
                                required
                                inputProps={{ readOnly: true }}
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>
                                {apprisalAccesser.map((aaps, index) => (
                                    <MenuItem key={index} value={aaps.id}>{aaps.label}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        {errors.two_approver_type && (
                            <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                {errors.two_approver_type}
                            </Typography>
                        )}
                    </Grid>



                    {/* Submit Button */}
                    {/* <Grid item xs={12} className="flex justify-end">
                        <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                            Save
                        </Button>
                    </Grid> */}
                </Grid>
            </form>
        </Box>
    );
};

export default ApprisalPage;
