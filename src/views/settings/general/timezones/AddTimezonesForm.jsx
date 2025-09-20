import React, { useState } from 'react';
import { TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';

const AddTimeZonesForm = () => {
    const [formData, setFormData] = useState({
        TimeZonesCode: '',
        TimeZones: '',
        TimeZonesDescription: ''
    });

    const [errors, setErrors] = useState({});

    // Handle form changes
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Validate the form before submission
    const validateForm = () => {
        const newErrors = {};

        if (!formData.TimeZonesCode) newErrors.TimeZonesCode = 'TimeZones Code is required';
        if (!formData.TimeZones) newErrors.TimeZones = 'TimeZones is required';
        if (!formData.TimeZonesDescription) newErrors.TimeZonesDescription = 'TimeZones Description is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();
        if (validateForm()) {
            console.log('Form Data Submitted:', formData);
            // Reset form after submission
            setFormData({
                TimeZonesCode: '',
                TimeZones: '',
                TimeZonesDescription: ''
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '600px', margin: 'auto' }}>
            <Grid container spacing={2}>
                {/* TimeZones Code */}
                <Grid item xs={12} sm={12} className='pb-3'>

                    <TextField
                        fullWidth
                        label="TimeZones Code"
                        name="TimeZones-code"
                        value={formData.TimeZones}
                        onChange={handleChange}
                        error={!!errors.TimeZones}
                        helperText={errors.TimeZones}
                    />
                </Grid>

                {/* TimeZones */}
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="TimeZones"
                        name="TimeZones"
                        value={formData.TimeZones}
                        onChange={handleChange}
                        error={!!errors.TimeZones}
                        helperText={errors.TimeZones}
                    />
                </Grid>

                {/* TimeZones Description */}
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="TimeZones Description"
                        name="TimeZonesDescription"
                        value={formData.TimeZonesDescription}
                        onChange={handleChange}
                        error={!!errors.TimeZonesDescription}
                        helperText={errors.TimeZonesDescription}
                        multiline
                        rows={4}
                        maxRows={6}
                    />
                </Grid>

                {/* Submit Button */}
                <Grid item xs={12} className='grid justify-items-center'>
                    <Button type="submit" variant="contained" color="primary" className='mt-4'>
                        Add TimeZones
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default AddTimeZonesForm;
