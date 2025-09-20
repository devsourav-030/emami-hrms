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
import Approval from '@/components/approvalPermissions/ResumeApproval';

const RecruitmentOpeningsForm = ({ jobData, interviewData, candidateData, interviewSheduleData }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [loading, setLoading] = useState(false);
    const path = '/upload/resume_files/';

    const initDatas = {
        interview_shedule_id: interviewSheduleData[0].interview_shedule_id,
        jobId: jobData[0].id,
        interview_id: interviewSheduleData[0].interview_id,
        candidate_id: interviewSheduleData[0].candidate_id,
        permission: '',
        reason: '',
        employee_id: token.username,
    };

    const [formData, setFormData] = useState(initDatas);
    const [errors, setErrors] = useState({});
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const [candidates, setcandidates] = useState([]);
    const [permission, setPermission] = useState('')


    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 12 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required'
        }

        if (formData.permission === 13 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required '
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return

        try {
            setLoading(true);
            const response = await axios.post("/api/recruitment/openings/interview/save-interviewer-openion", formData);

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
                <Typography className='capitalize font-semibold text-2xl text-primary'> Interview Details</Typography>

            </Box>
            <Divider variant="middle" className='my-4' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
                <form onSubmit={handleSubmit}>

                    <Grid container spacing={5}>
                        <Grid item xs={4}>

                            <TextField
                                fullWidth
                                label='Job ID'
                                placeholder='Job ID'
                                inputProps={{ readOnly: true }}
                                InputLabelProps={{ shrink: true }}
                                value={jobData[0].vacancyno}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>

                            <TextField
                                fullWidth
                                label='Job Title'
                                placeholder='Job Title'
                                inputProps={{ readOnly: true }}
                                InputLabelProps={{ shrink: true }}
                                value={jobData[0].job_title}

                                className='mt-2'
                            />

                        </Grid>
                        <Grid item xs={4}>

                            <TextField
                                fullWidth
                                label='Interview Name'
                                placeholder='Interview Name'
                                inputProps={{ readOnly: true }}
                                InputLabelProps={{ shrink: true }}
                                value={interviewData[0].interview_name}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >

                                <TextField
                                    fullWidth
                                    label='Interview Type'
                                    placeholder='Interview Type'
                                    inputProps={{ readOnly: true }}
                                    InputLabelProps={{ shrink: true }}
                                    value={interviewData[0].interview_type}
                                    className='mt-2'
                                />
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >

                                <TextField
                                    fullWidth
                                    label='Interview Round'
                                    placeholder='Interview Round'
                                    inputProps={{ readOnly: true }}
                                    InputLabelProps={{ shrink: true }}
                                    value={interviewData[0].round}
                                    className='mt-2'
                                />
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <Box className='mt-2'>
                                <DynamicDateTimePicker

                                    // defaultValue="2023-12-19"
                                    name='interview_date_time'
                                    label="Interview Date Time"

                                    defaultValue={dayjs(interviewData[0].interview_date_time).format("DD-MM-YYYY HH:mm:ss")}
                                    inputProps={{ readOnly: true }}

                                />
                            </Box>

                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >

                                <TextField
                                    fullWidth
                                    label='Interview Round'
                                    placeholder='Interview Round'
                                    inputProps={{ readOnly: true }}
                                    InputLabelProps={{ shrink: true }}
                                    value={interviewData[0].round}
                                    className='mt-2'
                                />
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Candidate Name'
                                placeholder='Candidate Name'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={`${candidateData[0].prefix} ${candidateData[0].firstname} ${candidateData[0].lastname}`}
                                inputProps={{ readOnly: true }}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Date Of Birth'
                                placeholder='Date Of Birth'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                defaultValue={dayjs(candidateData[0].date_of_birth).format("DD-MM-YYYY")}
                                inputProps={{ readOnly: true }}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Permanent Address'
                                placeholder='Permanent Address'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].permanent_address}
                                inputProps={{ readOnly: true }}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Present Address'
                                placeholder='Present Address'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].present_address}
                                inputProps={{ readOnly: true }}

                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Total Experience (years)'
                                placeholder='Total Experience (years)'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].total_experiance}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Present CTC'
                                placeholder='Present CTC'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].current_ctc}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Present Employer Experience (years)'
                                placeholder='Present Employer Experience (years)'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].current_company_experiance}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Qualification'
                                placeholder='Qualification'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].qualification}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Mobile No'
                                placeholder='Mobile No'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].mobile}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Email'
                                placeholder='Email'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].email}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Skillset'
                                placeholder='Skillset'
                                multiline="2" InputLabelProps={{ shrink: true }}
                                value={candidateData[0].skill_set}
                                inputProps={{ readOnly: true }}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                Resume Uploaded File
                            </Typography>

                            <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>

                                <li key={1} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                    <a href={`${path}${candidateData[0].cv_file}`} download>
                                        <Button
                                            component="label"
                                            role={undefined}
                                            variant="contained"
                                            required
                                            tabIndex={-1}
                                            startIcon={<i className="ri-file-download-line" />}
                                        >
                                            {candidateData[0].cv_file} {/* Show file name on button */}
                                        </Button>
                                    </a>
                                </li>

                            </ul>
                        </Grid>
                        {interviewSheduleData[0]?.status == "14" ? (
                            < Approval
                                permission={permission}
                                handlePermissionChange={handlePermissionChange}
                                formData={formData}
                                handleFormChange={handleFormChange}
                                errors={errors}
                                userType="INTERVIEWER"

                            />
                        ) : (
                            <>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label='Interviewer Status'
                                        placeholder='Interviewer Status'
                                        multiline="2" InputLabelProps={{ shrink: true }}
                                        value={interviewSheduleData[0].status_name}
                                        inputProps={{ readOnly: true }}
                                        className='mt-2'
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        fullWidth
                                        label='Interviewer Remarks'
                                        placeholder='Interviewer Remarks'
                                        multiline="2" InputLabelProps={{ shrink: true }}
                                        value={interviewSheduleData[0].interviewer_comment}
                                        inputProps={{ readOnly: true }}
                                        className='mt-2'
                                    />
                                </Grid>
                            </>
                        )}
                    </Grid>



                </form>
            </Box>
        </Box >
    )
}

export default RecruitmentOpeningsForm
