import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const JobHistoryForm = () => {
    const [formValues, setFormValues] = useState({
        PreviousCompany: '',
        PreviousDesignation: '',
        fromDate: '',
        toDate: '',
        Months: '',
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
                label="Previous Company"
                name="PreviousCompany"
                value={formValues.PreviousCompany}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
            />
            <TextField
                label="Previous Designation"
                name="PreviousDesignation"
                value={formValues.PreviousDesignation}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
            />
            <TextField
                label="From Date"
                name="fromDate"
                type="date"
                value={formValues.fromDate}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
                InputLabelProps={{ shrink: true }}
            />
            <TextField
                label="To Date"
                name="toDate"
                type="date"
                value={formValues.toDate}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
                InputLabelProps={{ shrink: true }}
            />
            <TextField
                label="No. of Months"
                name="Months"
                type="number"
                value={formValues.Months}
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

            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                Submit
            </Button>
        </Box>
    );
};

export default JobHistoryForm;
