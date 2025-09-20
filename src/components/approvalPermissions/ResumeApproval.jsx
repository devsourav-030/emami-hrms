import React, { useState, useEffect } from 'react';

import { Grid, FormControl, InputLabel, Select, MenuItem, TextField, Button } from '@mui/material';
import axios from 'axios'

const Approval = ({
    permission,
    handlePermissionChange,
    formData,
    handleFormChange,
    errors,
    userType
}) => {
    // Set the label for the select field.
    const [labelText] = useState('Candidate Status');
    const [menuOptions, setmenuOptions] = useState([]);
    let rejectedValue = [11, 13, 12];

    useEffect(() => {

        const fetchApprovalItems = async (min, max) => {
            try {
                const response = await axios.post('/api/recruitment/openings/candidate/get-opening-status', { minValue: min, maxValue: max })

                const ItemMapp = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        value: item.sid,
                        label: item.status_name
                    }))
                    : []

                setmenuOptions(ItemMapp);
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {

            }
        }

        if (userType == "HR") {
            fetchApprovalItems(7, 9)
        } else if (userType == "DH") {
            fetchApprovalItems(10, 11)
        } else if (userType == "INTERVIEWER") {
            fetchApprovalItems(12, 13)
        }


    }, [userType])

    const showReason = rejectedValue.includes(permission);

    return (
        <Grid container spacing={2} className="p-6 border rounded m-5">
            <Grid item xs={12}>
                <FormControl fullWidth className="mt-3">
                    <InputLabel id="permission-label">{labelText}</InputLabel>
                    <Select
                        value={permission}
                        label={labelText}
                        onChange={handlePermissionChange}
                        required
                    >
                        {menuOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {showReason && (
                    <TextField
                        id="outlined-basic"
                        label="Comment"
                        variant="outlined"
                        value={formData.reason}
                        onChange={e => handleFormChange('reason', e.target.value)}
                        fullWidth
                        className="mt-5"
                        multiline
                        rows={4}
                        error={!!errors.reason}
                        helperText={errors.reason}
                    />
                )}
            </Grid>

            <Grid item xs={12} className="flex justify-end align-middle">
                <Button type="submit" variant="contained" sx={{ backgroundColor: '#1568B6', marginTop: 2 }}>
                    Submit
                </Button>
            </Grid>
        </Grid>
    );
};

export default Approval;
