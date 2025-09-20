'use client';
import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import axios from 'axios';
import dayjs from 'dayjs';
import {
    TextField, Button, Grid, FormLabel, Card, CardContent,
    Typography, Box, Autocomplete, Table, TableContainer,
    TableHead, TableBody, TableCell, TableRow, Dialog,
    DialogTitle, DialogContent, DialogContentText, DialogActions
} from '@mui/material';
import * as XLSX from 'xlsx';
import Alert from '@mui/material/Alert';
import writeXlsxFile from 'write-excel-file';

import DynamicDatePicker from '@/components/date-picker/datePicker';
import Loader from '@/components/loder';

const ReportForm = ({ FYY, Bunits, alert, department }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [openDialog, setOpenDialog] = useState(false);

    const [dialogConfig, setDialogConfig] = useState({
        title: '',
        message: '',
        action: '' // 'release' or 'rollback'
    });

    const initialData = {
        'userID': token.username,
        'userBusinessUnitId': token.userBusinessUnitId,
        financial_year: '',
        business_unit: '',
        department_id: '',
        actionFor: '',
    };

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [actionType, setActionType] = useState('');
    const [failure, setfailure] = useState(false);
    const [failureMessage, setfailureMessage] = useState('');

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });

        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };

                delete newErrors[field];

                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.business_unit) newErrors.business_unit = 'Branch is required';
        if (!formData.department_id) newErrors.department_id = 'Department is required';
        if (!formData.financial_year) newErrors.financial_year = 'Financial Year is required';
        if (!actionType) newErrors.action = 'Please select an action';
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleActionClick = (action) => {
        setActionType(action);

        if (validateForm()) {
            setDialogConfig({
                title: action === 'release' ? 'Confirm PMS Release' : 'Confirm PMS Rollback',
                message: action === 'release'
                    ? 'Are you sure you want to release the PMS? Once released, no changes or alterations can be made. Are you sure to proceed?'
                    : 'Are you sure you want to rollback the PMS? This action cannot be undone.',
                action: action
            });
            setOpenDialog(true);
        }
    };

    const handleConfirmAction = async () => {
        setOpenDialog(false);
        setLoading(true);

        try {
            const payload = {
                ...formData,
                actionFor: dialogConfig.action
            };

            const response = await axios.post('/api/appraisal/pms-relase-rollback', { payload });

            if (response.data.status == '200') {
                setSuccessMessage(response.data.message);
                setSuccess(true);
            } else {
                setfailureMessage(response.data.message)
                setfailure(true);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    return (
        <>
            <Card>
                <CardContent className='P-6 m-8'>
                    <form style={{ width: '100%', margin: 'auto' }}>
                        <Grid container spacing={5}>
                            <Grid item md={12} xs={12} sm={12}>
                                <Typography component='h3' color='primary' className='font-semibold text-2xl'>
                                    PMS Release / Rollback
                                </Typography>
                                {success && (
                                    <Alert severity="success">
                                        {successMessage}
                                    </Alert>
                                )}
                                {failure && (
                                    <Alert severity="error">
                                        {failureMessage}
                                    </Alert>
                                )}
                            </Grid>
                            {alert && <Grid item md={12} xs={12} sm={12}>{alert}</Grid>}
                            {errors.action && (
                                <Grid item md={12} xs={12} sm={12}>
                                    <Alert severity="error">{errors.action}</Alert>
                                </Grid>
                            )}

                            <Grid item md={4} xs={12} sm={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Branch </FormLabel>
                                <Autocomplete
                                    disableCloseOnSelect
                                    options={Bunits}
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, newValue) => {
                                        handleFormChange('business_unit', newValue?.id || '');
                                    }}
                                    value={Bunits.find((b) => b.id === formData.business_unit) || null}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Business Unit"
                                            error={!!errors.business_unit}
                                            helperText={errors.business_unit}
                                        />
                                    )}
                                    className='mt-3'
                                />
                            </Grid>
                            <Grid item md={4} xs={12} sm={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Department </FormLabel>
                                <Autocomplete
                                    disableCloseOnSelect
                                    options={department}
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, newValue) => handleFormChange('department_id', newValue?.id || '')}
                                    value={department.find((b) => b.id === formData.department_id) || null}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Department"
                                            error={!!errors.department_id}
                                            helperText={errors.department_id}
                                        />
                                    )}
                                    className='mt-3'
                                />
                            </Grid>
                            <Grid item md={4} xs={12} sm={12} className='pb-3'>
                                <Box className='mb-3'>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                                        Select Financial Year
                                    </FormLabel>
                                </Box>
                                <Box className='mt-3'>
                                    <Autocomplete
                                        disableCloseOnSelect
                                        options={FYY}
                                        getOptionLabel={(option) => option.label}
                                        onChange={(event, newValue) => handleFormChange('financial_year', newValue?.id || '')}
                                        value={FYY.find((b) => b.id === formData.financial_year) || null}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Financial Year"
                                                error={!!errors.financial_year}
                                                helperText={errors.financial_year}
                                            />
                                        )}
                                        className='mt-3'
                                    />
                                </Box>
                            </Grid>
                        </Grid>
                        <Box className='flex justify-end align-middle'>
                            <Button
                                variant='contained'
                                className='mt-3 mr-2 bg-red-500'
                                onClick={() => handleActionClick('rollback')}
                                disabled={loading}
                            >
                                <i className="ri-arrow-go-back-line mr-2"></i>
                                {loading && actionType === 'rollback' ? 'Processing...' : 'Rollback PMS'}
                            </Button>
                            <Button
                                variant='contained'
                                className='mt-3 bg-green-500'
                                onClick={() => handleActionClick('release')}
                                disabled={loading}
                            >
                                <i className="ri-checkbox-circle-line  mr-2"></i>
                                {loading && actionType === 'release' ? 'Processing...' : 'Release PMS'}
                            </Button>
                        </Box>
                    </form>
                </CardContent>
            </Card>

            {/* Confirmation Dialog */}
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {dialogConfig.title}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {dialogConfig.message}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="primary">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirmAction}
                        color="primary"
                        autoFocus
                        variant="contained"
                        className={dialogConfig.action === 'release' ? 'bg-green-500' : 'bg-red-500'}
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ReportForm;
