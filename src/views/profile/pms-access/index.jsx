import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Autocomplete, TextField, Button, Box, Typography, Stack } from '@mui/material';

export default function ViewApprisalController({ userid }) {
    const [appraiser, setAppraiser] = useState(null);
    const [reviewer, setReviewer] = useState(null);
    const [originalAppraiser, setOriginalAppraiser] = useState(null);
    const [originalReviewer, setOriginalReviewer] = useState(null);
    const [readOnlyMode, setReadOnlyMode] = useState(true);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await axios.get('/api/hr/employee/employee-list');
                if (Array.isArray(response.data)) {
                    const mappedData = response.data.map(item => ({
                        id: item.emp_sap_id,
                        name: `${item.prefix} ${item.firstname} ${item.lastname} (${item.emp_sap_id})`,
                    }));
                    setEmployees(mappedData);
                }
            } catch (error) {
                console.error('Error fetching employees:', error);
            }
        };

        fetchEmployees();
    }, []);

    useEffect(() => {
        const fetchApprovers = async () => {
            try {
                const response = await axios.post('/api/hr/employee/get-employee', { userID: userid });
                if (Array.isArray(response.data) && response.data.length > 0) {
                    const item = response.data[0];
                    const appraiserObj = employees.find(emp => emp.id === item.one_apprisal_approver) || null;
                    const reviewerObj = employees.find(emp => emp.id === item.two_apprisal_approver) || null;

                    setAppraiser(appraiserObj);
                    setReviewer(reviewerObj);
                    setOriginalAppraiser(appraiserObj);
                    setOriginalReviewer(reviewerObj);
                }
            } catch (error) {
                console.error('Error fetching approvers:', error);
            } finally {
                setLoading(false);
            }
        };

        if (employees.length > 0) {
            fetchApprovers();
        }
    }, [userid, employees]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!appraiser || !reviewer) {
            alert("Please select both Appraiser and Reviewer.");
            return;
        }

        try {
            const payload = {
                userID: userid,
                one_apprisal_approver: appraiser.id,
                two_apprisal_approver: reviewer.id,
            };

            const response = await axios.post('/api/hr/employee/common/update-appraisal', payload);
            if (response.status === 200) {
                alert("Appraiser and Reviewer updated successfully.");
                setOriginalAppraiser(appraiser);
                setOriginalReviewer(reviewer);
                setReadOnlyMode(true);
            }
        } catch (error) {
            console.error('Error submitting appraisal update:', error);
            alert("An error occurred while updating.");
        }
    };

    const handleEdit = () => setReadOnlyMode(false);

    const handleCancel = () => {
        setAppraiser(originalAppraiser);
        setReviewer(originalReviewer);
        setReadOnlyMode(true);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            className="rounded-lg p-6"
            sx={{ maxWidth: 500, mx: 'auto', mt: 4, backgroundColor: '#fff', boxShadow: 3 }}
        >
            <Typography variant="h5" gutterBottom className="text-primary font-bold mb-4">
                Appraiser & Reviewer Selection
            </Typography>

            <Typography variant="h6">Select Appraiser</Typography>
            <Box className='mt-3'>
                <Autocomplete
                    options={employees}
                    getOptionLabel={(option) => option.name}
                    value={appraiser}
                    onChange={(event, newValue) => !readOnlyMode && setAppraiser(newValue)}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="Appraiser"
                            fullWidth
                            InputProps={{ ...params.InputProps, readOnly: readOnlyMode }}
                        />
                    )}
                    disabled={readOnlyMode}
                    sx={{ mb: 3 }}
                />
            </Box>

            <Typography variant="h6">Select Reviewer</Typography>
            <Box className='mt-3'>
                <Autocomplete
                    options={employees.filter(emp => !appraiser || emp.id !== appraiser.id)}
                    getOptionLabel={(option) => option.name}
                    value={reviewer}
                    onChange={(event, newValue) => !readOnlyMode && setReviewer(newValue)}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label="Reviewer"
                            fullWidth
                            InputProps={{ ...params.InputProps, readOnly: readOnlyMode }}
                        />
                    )}
                    disabled={readOnlyMode}
                    sx={{ mb: 3 }}
                />
            </Box>
            {readOnlyMode ? (
                <Button variant="contained" fullWidth onClick={handleEdit} className='bg-purple-900'>
                    Edit
                </Button>
            ) : (
                <Stack direction="row" spacing={2}>
                    <Button type="submit" variant="contained" color="primary" fullWidth>
                        Submit
                    </Button>
                    <Button variant="outlined" color="secondary" fullWidth onClick={handleCancel}>
                        Cancel
                    </Button>
                </Stack>
            )}
        </Box>
    );
}
