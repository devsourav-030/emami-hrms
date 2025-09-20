import React, { useState, useEffect } from 'react';


import axios from 'axios'

import { Grid, FormControl, InputLabel, Select, MenuItem, TextField, Button, Box, Divider, Typography } from '@mui/material';

import Loader from '@components/loder';



const Approval = ({ permission, handlePermissionChange, formData, handleFormChange, errors, business_unit_id, module_id, approval_leavel, approvar_user, commentBoxText }) => {
    const [leabelText, setLeabelText] = useState('');
    const [buttonText, setButtonText] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const fetchApprovalText = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/module/aproval-text', {
                    business_unit_id: business_unit_id,
                    module_id: module_id,
                    business_unit_id: business_unit_id,
                    approval_leavel: approval_leavel,
                    approvar_user: approvar_user,
                })

                setLeabelText(response.data[0] ? response.data[0].label_text : "..");
                setButtonText(response.data[0] ? response.data[0].button_text : "..");
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchApprovalText()
    }, [])





    return (
        <Box className='w-full mx-auto p-6 ml-6' >
            <Divider className="my-5">
                <Typography color="primary" className="font-medium text-primary text-lg text-center">
                    Request Approval
                </Typography>
            </Divider>

            <Grid container spacing={2} className='p-6 border rounded'>

                <Grid item xs={12}>
                    <FormControl fullWidth className='mt-3'>
                        <InputLabel id='permission-label'>{leabelText}</InputLabel>
                        <Select
                            value={permission}
                            label={leabelText}
                            onChange={handlePermissionChange}
                            required
                        >
                            <MenuItem value={2}>Accepted</MenuItem>
                            {module_id != '18' && (
                                <MenuItem value={5}>Review</MenuItem>
                            )}
                            <MenuItem value={3}>Rejected</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField
                        id='outlined-basic'
                        label={commentBoxText ? commentBoxText : 'Comment'}
                        variant='outlined'
                        value={formData.reason}
                        onChange={e => handleFormChange('reason', e.target.value)}
                        fullWidth
                        className='mt-5'
                        multiline
                        rows={4}
                        error={!!errors.reason}
                        helperText={errors.reason}
                    />
                </Grid>

                <Grid item xs={12} className='flex justify-end align-middle'>
                    <Button type='submit' variant='contained' sx={{ backgroundColor: '#1568B6', marginTop: 2 }}>
                        {buttonText}
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Approval;
