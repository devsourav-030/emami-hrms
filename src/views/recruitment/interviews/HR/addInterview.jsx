'use client'

// React Imports
import { useState, useEffect } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Autocomplete from '@mui/material/Autocomplete'
import { TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@/components/loder';

import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'



const RecruitmentOpeningsForm = ({ jobLists, interViewers }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    const initDatas = {
        candidate_id: "",
        job_req_id: "",
        interview_type: '',
        interview_name: '',
        round: '',
        interview_date_time: '',
        interviewer: '',

    };


    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [candidateName, setcandidateName] = useState('');
    const [vacencyCode, setvacencyCode] = useState('');
    const [candidates, setcandidates] = useState([]);



    const fetchCandidates = async (dept) => {


        try {
            const response = await axios.post('/api/recruitment/openings/interview/HR/get-candidate-for-interview', { job_req_id: dept }) // Ensure get is a promise
            const sections = response.data

            const formattedSections = sections.map(item => ({
                label: `${item.prefix} ${item.firstname} ${item.lastname}`,
                id: item.candidate_id
            }))

            setcandidates(formattedSections) // Assuming setSetsection is a state setter

        } catch (error) {

            console.error('Error fetching section list:', error)
        } finally {

        }
    }

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();


        // if (!validateForm()) return
        formData.employee_id = token.username;

        const updatedFormData = {
            ...formData,
            interview_date_time: dayjs(formData.interview_date_time, 'DD-MM-YYYY HH:mm:ss').format('YYYY-MM-DD HH:mm:ss'),

        };

        try {
            setLoading(true);
            const response = await axios.post("/api/recruitment/openings/interview/HR/save", updatedFormData);

            setSuccessMessage('')
            setErrorMessage('')

            if (response.data.status === 200) {
                setLoading(false);
                setSuccessMessage(response.data.message);
                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);
                setErrorMessage(response.data.message);
            } else {
                setErrorMessage(response.data.message);
            }
        } catch (error) {
            console.log(error);
            setErrorMessage("Unable to save data");
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <Loader />;
    }

    return (
        <Box className='p-5'>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
                <Typography className='capitalize font-semibold text-2xl text-primary'>Add Interview</Typography>

            </Box>
            <Divider variant="middle" className='my-4' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
                <form onSubmit={handleSubmit}>

                    <Grid container spacing={5}>
                        <Grid items xs={12}>
                            <Typography variant='h5' className='capitalize font-semibold text-base mt-5 mb-0 mx-5'>
                                Interview Details
                            </Typography>
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <Autocomplete
                                disableCloseOnSelect
                                id='combo-box-demo'
                                options={jobLists}
                                getOptionLabel={option => option.label}
                                onChange={(event, newValue) => {
                                    handleFormChange('job_req_id', newValue?.id || '');

                                    if (newValue) {
                                        fetchCandidates(newValue.id);
                                    }
                                }}
                                renderInput={params => <TextField {...params} label='Job Request' />}

                                className='mt-2'
                                required

                            />
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <Autocomplete
                                disableCloseOnSelect
                                id='combo-box-demo'
                                options={candidates}
                                getOptionLabel={option => option.label}
                                onChange={(event, newValue) => handleFormChange('candidate_id', newValue?.id || '')}
                                renderInput={params => <TextField {...params} label='Candidate' />}
                                className='mt-2'
                                required
                            />
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <TextField
                                fullWidth
                                label='Interview Name'
                                placeholder='Interview Name'

                                inputProps={{ required: true }}
                                InputLabelProps={{ shrink: true }}
                                value={formData.interview_name}
                                onChange={e => handleFormChange('interview_name', e.target.value)}
                                error={!!errors.interview_name}
                                helperText={errors.interview_name}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <FormControl fullWidth >
                                <InputLabel>Interview Type</InputLabel>
                                <Select
                                    label="Interview Type"
                                    name="interview_type"
                                    value={formData.interview_type}
                                    onChange={(e) => handleFormChange("interview_type", e.target.value)}
                                >
                                    <MenuItem value="In-Person">In Person</MenuItem>
                                    <MenuItem value="Phone">Phone </MenuItem>
                                    <MenuItem value="Online-Meeting">Online Meeting</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <FormControl fullWidth >
                                <InputLabel>Interview Round</InputLabel>
                                <Select
                                    label="Interview Type"
                                    name="round"
                                    value={formData.round}
                                    onChange={(e) => handleFormChange("round", e.target.value)}
                                    defaultValue='0'
                                >
                                    <MenuItem value="0">Select One</MenuItem>
                                    {[...Array(5)].map((_, index) => (
                                        <MenuItem key={index + 1} value={index + 1}>
                                            Round {index + 1}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item md={4} xs={12}>

                            <DynamicDateTimePicker

                                // defaultValue="2023-12-19"
                                name='interview_date_time'
                                label="Interview Date Time"
                                value={formData.interview_date_time}
                                defaultValue={formData.interview_date_time}
                                inputProps={{ required: true }}
                                onChange={(e) => handleFormChange("interview_date_time", e.target.value)}
                                required

                                error={!!errors.interview_date_time}
                                helperText={errors.interview_date_time}
                            />
                        </Grid>
                        <Grid item md={4} xs={12}>
                            <FormControl fullWidth >
                                <InputLabel></InputLabel>
                                <Autocomplete
                                    name="Interviewer"
                                    multiple={true}
                                    disableCloseOnSelect
                                    id="employee-autocomplete"
                                    options={interViewers}
                                    getOptionLabel={(option) => option.label}
                                    value={formData.interviewer[0]}
                                    InputLabelProps={{ shrink: true }}
                                    onChange={(event, newValue) => {

                                        handleFormChange('interviewer', newValue ? [newValue] : []);

                                    }}
                                    renderInput={(params) => <TextField {...params} label="Employee" />}
                                    isOptionEqualToValue={(option, value) => Number(option.id) === Number(value.id)}
                                    sx={{ mt: 2 }}

                                />
                            </FormControl>
                        </Grid>
                    </Grid>

                    <Box className='flex justify-end'>
                        <Button type="submit" variant='contained' className='mt-4'>
                            Submit
                        </Button>

                    </Box>
                </form>
            </Box>
        </Box >
    )
}

export default RecruitmentOpeningsForm
