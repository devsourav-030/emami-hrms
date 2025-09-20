
import React, { useState } from 'react';

import { TextField, Button, Grid, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';


const AddUserRequestForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        status: '',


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

        if (!formData.status) newErrors.status = 'Status is required';
        if (!formData.role) newErrors.role = 'Role is required';
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const renderroleOptions = () => {

        if (formData.startDate === formData.endDate) {
            return (
                <>
                    <MenuItem value="Administrator">Administrator</MenuItem>
                    <MenuItem value="Moderator">Moderator</MenuItem>
                    <MenuItem value="User">User</MenuItem>
                    <MenuItem value="Developer">Developer</MenuItem>
                </>
            );
        } else {
            return <MenuItem value="Full Day">Full Day</MenuItem>;
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '600px', margin: 'auto' }} >
            <Grid container spacing={2}>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        value={formData.name}

                    />
                </Grid>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        value={formData.email}
                        type='email'

                    />
                </Grid>



                <Grid item xs={12} sm={12} className='pb-3'>
                    <FormControl fullWidth error={!!errors.role}>
                        <InputLabel>Role</InputLabel>
                        <Select
                            label="Role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            {renderroleOptions()}
                        </Select>
                        {errors.role && <FormHelperText>{errors.role}</FormHelperText>}
                    </FormControl>
                </Grid>
                <Grid item xs={12} sm={12} className='pb-3'>
                    <FormControl fullWidth error={!!errors.status}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            label="Status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="Inctive">Inctive</MenuItem>

                        </Select>
                        {errors.status && <FormHelperText>{errors.status}</FormHelperText>}
                    </FormControl>
                </Grid>

                <Grid item xs={12} className='grid justify-items-center'>
                    <Button type="submit" variant="contained" color="primary" className='mt-4'>
                        Add User
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default AddUserRequestForm;
