import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const JobPositionForm = () => {
    const [formValues, setFormValues] = useState({
        Positions: '',
        JobTitle: '',
        JobDescription: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormValues({ ...formValues, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic
        console.log('Form Submitted:', formValues);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} className="add-job-history-form" sx={{ mt: 2 }}>
            <TextField
                label="Positions"
                name="Positions"
                value={formValues.Positions}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
            />
            <TextField
                label="Job Title"
                name="JobTitle"
                value={formValues.JobTitle}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
            />
            <TextField
                label="Job Description"
                name="JobDescription"
                value={formValues.JobDescription}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
            />

            {/* <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                Submit
            </Button> */}
        </Box>
    );
};

export default JobPositionForm;
