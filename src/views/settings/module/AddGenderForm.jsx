import React, { useState } from 'react';
import { TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';

const AddGenderForm = () => {
    const [formData, setFormData] = useState({
        genderCode: '',
        gender: '',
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

        if (!formData.genderCode) newErrors.genderCode = 'Gender Code is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        if (!formData.genderDescription) newErrors.genderDescription = 'Gender Description is required';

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
                genderCode: '',
                gender: '',
                genderDescription: ''
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '600px', margin: 'auto' }}>
            <Grid container spacing={2}>
                {/* Gender Code */}
                <Grid item xs={12} sm={12} className='pb-3'>
                   
                    <TextField
                        fullWidth
                        label="Gender Code"
                        name="gender-code"
                        value={formData.gender}
                        onChange={handleChange}
                        error={!!errors.gender}
                        helperText={errors.gender}
                    />
                </Grid>

                {/* Gender */}
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="Gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        error={!!errors.gender}
                        helperText={errors.gender}
                    />
                </Grid>




                {/* Submit Button */}
                <Grid item xs={12} className='grid justify-items-center'>
                    <Button type="submit" variant="contained" color="primary" className='mt-4'>
                        Add Gender
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default AddGenderForm;
