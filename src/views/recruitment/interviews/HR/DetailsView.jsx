'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Autocomplete from '@mui/material/Autocomplete'
import { TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@/components/loder';

import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'

const RecruitmentOpeningsForm = ({ jobLists, interViewers, candidateList, interviewData }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [loading, setLoading] = useState(false);

    const initDatas = {
        candidate_id: interviewData[0].candidate_id,
        job_req_id: interviewData[0].job_req_id,
        interview_type: interviewData[0].interview_type,
        interview_name: interviewData[0].interview_name,
        round: interviewData[0].round,
        interview_date_time: interviewData[0].interview_date_time,
        interviewer: interviewData[0].interviewer,
        interview_id: interviewData[0].interview_id,
        user_comment: interviewData[0].user_comment,
        is_cancel: 0,

    };

    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [candidates, setcandidates] = useState([]);
    const [cancelabel, setcancelabel] = useState(false);

    useEffect(() => {
        setcandidates(candidateList);
    }, [])

    const fetchCandidates = async (dept) => {
        try {
            const response = await axios.post('/api/recruitment/openings/interview/get-candidate-by-job', { job_req_id: dept })
            const sections = response.data

            const formattedSections = sections.map(item => ({
                label: `${item.prefix} ${item.firstname} ${item.lastname}`,
                id: item.candidate_id
            }))

            setcandidates(formattedSections)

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
            const response = await axios.post("/api/recruitment/openings/interview/HR/update", updatedFormData);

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

    const handelCancel = () => {
        setcancelabel(true);
        handleFormChange('is_cancel', 1);
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <Box className='p-5'>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
                <Typography className='capitalize font-semibold text-2xl text-primary'> Interview Details</Typography>

            </Box>
            <Divider variant="middle" className='my-4' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
                <form onSubmit={handleSubmit}>

                    <Grid container spacing={5}>
                        <Grid item xs={4}>
                            <Autocomplete
                                disableCloseOnSelect
                                id='combo-box-demo'
                                options={jobLists}
                                value={jobLists.find((jobLists) => jobLists.id === formData.job_req_id) || null}
                                getOptionLabel={option => option.label}
                                onChange={(event, newValue) => {
                                    handleFormChange('job_req_id', newValue?.id || '');

                                    if (newValue) {
                                        fetchCandidates(newValue.id);
                                    }
                                }}
                                inputProps={{ readOnly: true }}
                                renderInput={params => <TextField {...params} label='Job Request' />}
                                readOnly
                                className='mt-2'

                            />
                        </Grid>
                        <Grid item xs={4}>
                            <Autocomplete
                                disableCloseOnSelect
                                id='combo-box-demo'
                                options={candidates}
                                getOptionLabel={option => option.label}
                                onChange={(event, newValue) => handleFormChange('candidate_id', newValue?.id || '')}
                                renderInput={params => <TextField {...params} label='Candidate' />}
                                value={candidates.find((candidates) => candidates.id === formData.candidate_id) || null}
                                className='mt-2'
                                readOnly
                            />

                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Interview Name'
                                placeholder='Interview Name'
                                inputProps={{ readOnly: interviewData[0]?.interview_status != 14 }}
                                InputLabelProps={{ shrink: true }}
                                value={formData.interview_name}
                                onChange={e => handleFormChange('interview_name', e.target.value)}
                                error={!!errors.interview_name}
                                helperText={errors.interview_name}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Interview Type</InputLabel>
                                <Select
                                    label="Interview Type"
                                    name="interview_type"
                                    value={formData.interview_type}
                                    onChange={(e) => handleFormChange("interview_type", e.target.value)}
                                    inputProps={{ readOnly: interviewData[0]?.interview_status != 14 }}
                                >
                                    <MenuItem value="In-Person">In Person</MenuItem>
                                    <MenuItem value="Phone">Phone </MenuItem>
                                    <MenuItem value="Online-Meeting">Online Meeting</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Interview Round</InputLabel>
                                <Select
                                    label="Interview Round"
                                    name="round"
                                    value={formData.round}
                                    onChange={(e) => handleFormChange("round", e.target.value)}
                                    defaultValue='0'
                                    inputProps={{ readOnly: true }}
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
                        <Grid item xs={4}>

                            <DynamicDateTimePicker

                                // defaultValue="2023-12-19"
                                name='interview_date_time'
                                label="Interview Date Time"
                                value={formData.interview_date_time}
                                defaultValue={formData.interview_date_time}
                                inputProps={{ readOnly: interviewData[0]?.interview_status != 14 }}
                                onChange={(e) => handleFormChange("interview_date_time", e.target.value)}
                                required

                                error={!!errors.interview_date_time}
                                helperText={errors.interview_date_time}
                            />
                        </Grid>
                        <Grid item xs={4}>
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
                                    renderInput={(params) => <TextField {...params} label="Interviewer" />}
                                    isOptionEqualToValue={(option, value) => Number(option.id) === Number(value.id)}
                                    sx={{ mt: 2 }}
                                    readOnly

                                />
                            </FormControl>
                        </Grid>
                        {formData.is_cancel == "1" && (
                            <Grid item xs={4}>
                                <TextField
                                    fullWidth
                                    label='Interview Cancel Cause'
                                    placeholder='Interview Cancel Cause'
                                    multiline="2" InputLabelProps={{ shrink: true }}
                                    value={formData.user_comment}
                                    onChange={e => handleFormChange('user_comment', e.target.value)}
                                    error={!!errors.user_comment}
                                    helperText={errors.user_comment}
                                    className='mt-2'
                                />
                            </Grid>
                        )}
                    </Grid>
                    {interviewData[0]?.interview_status == "14" && (
                        <Box className='flex justify-end'>

                            <Button type="submit" variant='contained' className='mt-4' sx={{ mr: 2 }}>
                                Save
                            </Button>

                            {formData.is_cancel == "0" && (
                                <Button type="button" variant='contained' className='mt-4' onClick={handelCancel}>
                                    Cancel Interview
                                </Button>
                            )}
                        </Box>
                    )}
                </form>
            </Box>
        </Box >
    )
}

export default RecruitmentOpeningsForm
