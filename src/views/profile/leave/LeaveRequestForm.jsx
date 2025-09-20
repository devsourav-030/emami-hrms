
import React, { useState } from 'react';

import { TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';


const LeaveRequestForm = () => {
    const [formData, setFormData] = useState({
        availableLeaves: '10',
        leaveType: '',
        leaveDuration: '',
        startDate: '',
        endDate: '',
        reason: ''
    });

    const today = new Date().toISOString().split('T')[0];

    const [errors, setErrors] = useState({});

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (event) => {

        event.preventDefault();

        // Validation logic here
        if (validateForm()) {

            console.log('Form Data Submitted:', formData);
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.leaveType) newErrors.leaveType = 'Leave Type is required';
        if (!formData.leaveDuration) newErrors.leaveDuration = 'Leave Time is required';
        if (!formData.startDate) newErrors.startDate = 'Start Date is required';
        if (!formData.endDate) newErrors.endDate = 'End Date is required';

        if (!formData.reason) newErrors.reason = 'Reason is required';
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const renderLeaveDurationOptions = () => {

        if (formData.startDate === formData.endDate) {
            return (
                <>
                    <MenuItem value="Full Day">Full Day</MenuItem>
                    <MenuItem value="Half Day">Half Day</MenuItem>
                </>
            );
        } else {
            return <MenuItem value="Full Day">Full Day</MenuItem>;
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '600px', margin: 'auto' }}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="Avaiable Leaves"
                        name="availableLeaves"
                        value={10}
                        disabled
                    />
                </Grid>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <FormControl fullWidth error={!!errors.leaveType}>
                        <InputLabel>Leave Type</InputLabel>
                        <Select
                            label="Leave Type"
                            name="leaveType"
                            value={formData.leaveType}
                            onChange={handleChange}
                        >
                            <MenuItem value="Sick Leave">Sick Leave</MenuItem>
                            <MenuItem value="Vacation Leave">Vacation Leave</MenuItem>
                            <MenuItem value="Casual Leave">Casual Leave</MenuItem>
                        </Select>
                        {errors.leaveType && <FormHelperText>{errors.leaveType}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="Start Date"
                        name="startDate"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={formData.startDate}
                        onChange={handleChange}
                        error={!!errors.startDate}
                        helperText={errors.startDate}
                        // Set minimum date to today
                        inputProps={{ min: today }}
                    />

                </Grid>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="End Date"
                        name="endDate"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={formData.endDate}
                        onChange={handleChange}
                        error={!!errors.endDate}
                        helperText={errors.endDate}
                        // Set minimum date to startDate to ensure endDate is not earlier
                        inputProps={{ min: formData.startDate }}
                    />

                </Grid>

                <Grid item xs={12} sm={12} className='pb-3'>
                    <FormControl fullWidth error={!!errors.leaveDuration}>
                        <InputLabel>Leave Duration</InputLabel>
                        <Select
                            label="Leave Duration"
                            name="leaveDuration"
                            value={formData.leaveDuration}
                            onChange={handleChange}
                        >
                            {renderLeaveDurationOptions()}
                        </Select>
                        {errors.leaveDuration && <FormHelperText>{errors.leaveDuration}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Reason"
                        name="reason"
                        multiline
                        rows={2}
                        value={formData.reason}
                        onChange={handleChange}
                        error={!!errors.reason}
                        helperText={errors.reason}
                    />
                </Grid>
                <Grid item xs={12} className='grid justify-items-center'>
                    <Button type="submit" variant="contained" color="primary" className='mt-4'>
                        Apply Request
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default LeaveRequestForm;
