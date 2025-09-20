'use client'

// React Imports
import { useState } from 'react'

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


// Job opening data
import jobOpeningList from '@/views/recruitment/jobOpeningList'

const RecruitmentOpeningsForm = () => {


    // State to track selected job title and corresponding data
    const [selectedJob, setSelectedJob] = useState(null)

    // Get the selected job data from jobOpeningList when a job is selected
    const handleJobTitleChange = (event, value) => {
        const job = jobOpeningList.find(job => job.jobTitle === value);

        setSelectedJob(job || null);
    }

    const [formData, setFormData] = useState({

        businessType: '',
        department: '',
        jobDesc: '',

    });

    return (
        <Card>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
                <Typography className='capitalize font-semibold text-2xl text-primary'>Add Openings</Typography>
                <Link href="/add-openings" className='me-6'><Button variant='contained'  >< i className="ri-arrow-left-line me-3" /> Back</Button></Link>
            </Box>
            <Divider variant="middle" className='mb-6' />
            <CardContent>
                <form onSubmit={e => e.preventDefault()}>

                    <Grid container spacing={5}>
                        <Grid items xs={12}>
                            <Typography variant='h5' className='capitalize font-semibold text-base ml-5'>
                                Business Details
                            </Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <TextField fullWidth label='Requisition Code *' placeholder='Req1125263' />
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Business Unit</InputLabel>
                                <Select
                                    label="Business Type"
                                    name="businessType"
                                    value={formData.businessType}
                                >
                                    <MenuItem value="No Unit">No Unit</MenuItem>
                                    <MenuItem value="HO">Head Office</MenuItem>
                                    <MenuItem value="Payroll">Payroll</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Department</InputLabel>
                                <Select
                                    label="Department"
                                    name="department"
                                    value={formData.department}
                                >
                                    <MenuItem value="Accounts">Accounts</MenuItem>
                                    <MenuItem value="IT">IT</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>


                        <Grid item xs={12}>
                            <Divider />
                            <Typography variant='h5' className='capitalize font-semibold text-base mt-5'>
                                Approvals
                            </Typography>
                        </Grid>


                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Reporting Manager</InputLabel>
                                <Select
                                    label="Reporting Manager"
                                    name="reportingManager"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Person 1</MenuItem>
                                    <MenuItem value="">Person 2</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Approver-1</InputLabel>
                                <Select
                                    label="Approver1"
                                    name="approver"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Person 1</MenuItem>
                                    <MenuItem value="">Person 2</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Approver-2</InputLabel>
                                <Select
                                    label="Approver2"
                                    name="approver2"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Person 1</MenuItem>
                                    <MenuItem value="">Person 2</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={6}>
                            <FormControl fullWidth >
                                <InputLabel>Approver-3</InputLabel>
                                <Select
                                    label="Approver3"
                                    name="approver3"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Person 1</MenuItem>
                                    <MenuItem value="">Person 2</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={6} className='pb-3'>
                            <TextField
                                fullWidth
                                label="Due Date"
                                name="duetDate"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={formData.dueDate}
                            />

                        </Grid>


                        <Grid item xs={12}>
                            <Divider />
                            <Typography variant='h5' className='capitalize font-semibold text-base mt-5'>
                                Job Description
                            </Typography>
                        </Grid>
                        {/* Job Title */}
                        <Grid item xs={4}>
                            <Autocomplete
                                disablePortal
                                options={jobOpeningList.map(job => job.jobTitle)}  // List of job titles
                                onChange={handleJobTitleChange}  // Update selected job
                                renderInput={(params) => <TextField {...params} label="Job Title" />}
                            />
                        </Grid>

                        {/* Display the corresponding position based on selected job title */}
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Position'
                                value={selectedJob?.position || ''}
                                placeholder='Position'
                                InputProps={{ readOnly: true }}
                            />
                        </Grid>

                        {/* Display the required number of positions based on selected job title */}
                        <Grid item xs={4}>
                            <TextField
                                fullWidth
                                label='Required no. of Positions *'
                                value={selectedJob?.requiredPositions || ''}
                                placeholder='Required no. of positions'
                                InputProps={{ readOnly: true }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Job Description"
                                name="jobDesc"
                                multiline
                                rows={4}
                                value={formData.jobDesc}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Required Skills"
                                name="reqSkill"
                                multiline
                                rows={4}
                                value={formData.reqSkill}
                            />
                        </Grid>




                        <Grid item xs={12}>
                            <Divider />
                            <Typography variant='h5' className='capitalize font-semibold text-base mt-5'>
                                Additional Details
                            </Typography>
                        </Grid>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label="Additional Information"
                                name="addInfo"
                                multiline
                                rows={4}
                                value={formData.addInfo}
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                label='Required Qualification'
                                value={formData.reqQualification}
                                placeholder='Required Qualification'
                            />
                            <TextField
                                fullWidth
                                label='Required Experience Range *'
                                value={formData.reqExp}
                                placeholder='Required Experience Range'
                                className='mt-4'
                            />
                        </Grid>

                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Employement Status</InputLabel>
                                <Select
                                    label="Employement Status"
                                    name="empStatus"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Contract</MenuItem>
                                    <MenuItem value="">Full Time</MenuItem>
                                    <MenuItem value="">Part Time</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Prirority</InputLabel>
                                <Select
                                    label="Prirority"
                                    name="prirority"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Very High</MenuItem>
                                    <MenuItem value="">High</MenuItem>
                                    <MenuItem value="">Normal</MenuItem>
                                    <MenuItem value="">Low</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={4}>
                            <FormControl fullWidth >
                                <InputLabel>Requisition Status</InputLabel>
                                <Select
                                    label="Requisition Status"
                                    name="reqStatus"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Initiated</MenuItem>
                                    <MenuItem value="">Completed</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={6}>
                            <FormControl fullWidth >
                                <InputLabel>Client</InputLabel>
                                <Select
                                    label="Requisition Status"
                                    name="reqStatus"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Client 1</MenuItem>
                                    <MenuItem value="">Client 2</MenuItem>
                                    <MenuItem value="">Client 3</MenuItem>
                                    <MenuItem value="">Client 4</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={6}>
                            <FormControl fullWidth >
                                <InputLabel>Recruiter</InputLabel>
                                <Select
                                    label="Requisition Status"
                                    name="reqStatus"
                                    value={formData.reportingManager}
                                >
                                    <MenuItem value="">Recruiter 1</MenuItem>
                                    <MenuItem value="">Recruiter 2</MenuItem>
                                    <MenuItem value="">Recruiter 3</MenuItem>
                                    <MenuItem value="">Recruiter 4</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>


                    </Grid>

                    <Box className='flex'>
                        <Button variant='contained' className='mt-4'> Save </Button>
                        <Button variant='outlined' type='submit' className='mt-4 ms-4'>
                            Back
                        </Button>
                    </Box>
                </form>
            </CardContent>
        </Card >
    )
}

export default RecruitmentOpeningsForm
