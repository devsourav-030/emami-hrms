import React, { useState } from 'react'

import Link from 'next/link'

import dayjs from 'dayjs';

import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slide,
  Box, Autocomplete, TextField,
} from '@mui/material'


import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { StaticDateTimePicker } from '@mui/x-date-pickers/StaticDateTimePicker'

import axios from 'axios'

import InterViewStatus from './InterviewStatusTable'
import RejectedAppointment from './RejectAppointment'


import Loader from '@components/loder'

const interviewduration = [
  {
    id: 15,
    label: '15 min'
  },
  {
    id: 30,
    label: '30min'
  },
  {
    id: 45,
    label: '45 min'
  },
  {
    id: 60,
    label: '60min'
  }
]


const getStatusValue = (status) => {
  switch (status) {
    case 0:
      return "New Apply"; // Status 0: Pending
    case 1:
      return "Interview Sheduled"; // Status 1: Approved
    case 2:
      return "Rejected"
    default:
      return "Unknown"; // Default case for other statuses
  }
};



const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />
})

const ProfileDetailsCard = ({ mode, applicationDeteils, jobDeteils, jobID, interviewList, interviewer }) => {
  // console.log(interviewer);

  const initialData = {
    applicant_id: '',
    job_id: '',
    round: '',
    interview_date: '',
    interview_end: '',
    duration: '',
    interviewer_id: '',
    application_hr_status: '1',
    rejection_cause: ''

  }



  const [open, setOpen] = useState(false)
  const [authValue, setAuthValue] = useState('1')
  const tokenData = localStorage.getItem('tokenData')
  const [formData, setFormData] = useState(initialData)
  const parsedTokenData = JSON.parse(tokenData)
  const [value, setValue] = React.useState(dayjs('2024-12-13'))
  const [loading, setLoading] = useState(false)

  const details = {
    firstName: applicationDeteils.firstName,
    lastName: applicationDeteils.lastName,
    email: applicationDeteils.emailAddress,
    phone: applicationDeteils.phoneNo,
    skillSet: applicationDeteils.skillSet,
    applicationDate: dayjs(applicationDeteils.created_time).format("DD-MM-YYYY"),
    interviewStatus: getStatusValue(applicationDeteils.status)
  }

  const handleAuthChange = event => {
    setAuthValue(event.target.value)
    handleFormChange('application_hr_status', event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })



  }

  const handleSubmit = async e => {
    e.preventDefault()
    console.log(formData);


    const updatedFormData = {
      ...formData,
      applicant_id: applicationDeteils.id,
      job_id: applicationDeteils.job_req_id,
      username: parsedTokenData.username,
      interview_date_time: dayjs(formData.interview_date).format("YYYY-MM-DD HH:mm:ss"),
      interview_endtime: dayjs(formData.interview_date).add(formData.duration, "minute").format("YYYY-MM-DD HH:mm:ss")
    }


    try {
      setLoading(true)
      setOpen(false)
      const response = await axios.post('/api/recruitment/interview/save-interview-slot', updatedFormData)

      setTimeout(() => {
        window.location.reload();
      }, 200);
    } catch (error) {
      console.log(error)

    } finally {
      setLoading(false)
    }

  }


  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  if (loading) {
    return <Loader /> // You can customize this loading indicator
  }

  return (
    <div style={{ padding: '20px' }} className='flex flex-wrap justify-around'>
      <Card className='mb-6'>
        <CardContent>
          <Typography variant='h4' gutterBottom style={{ fontWeight: 'bold', color: '#1976d2' }}>
            Applicant Details
          </Typography>
          <Grid container spacing={2} style={{ marginTop: '8px' }}>
            {Object.entries(details).map(([key, value]) => (
              <Grid item xs={12} sm={12} key={key}>
                <Typography variant='body1' className='text-lg'>
                  <strong className='text-gray-800'>{`${key.charAt(0).toUpperCase() + key.slice(1)}:`}</strong> {value}
                </Typography>
              </Grid>
            ))}
            <Grid item xs={12} sm={12}>
              <InterViewStatus interviewList={interviewList} />
            </Grid>
          </Grid>
          {applicationDeteils.status === 0 && (
            <Box className='flex justify-end'>
              <Button variant='contained' color='secondary' onClick={handleClickOpen}>
                Add Interview Schedule
              </Button>
            </Box>)}
        </CardContent>
      </Card>

      <Dialog open={open} TransitionComponent={Transition} keepMounted onClose={handleClose}>
        <form onSubmit={handleSubmit}>
          <DialogTitle className='font-semibold text-lg'>Applicant Selection</DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl>
                  <FormLabel id='selection-status-label'>Selection Status</FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby='selection-status-label'
                    name='selection-status-group'
                    value={authValue}
                    onChange={handleAuthChange}
                  >
                    <FormControlLabel value='1' control={<Radio />} label='Schedule Appointment' />
                    <FormControlLabel value='2' control={<Radio />} label='Rejected' />
                  </RadioGroup>
                </FormControl>
              </Grid>
              {authValue === '1' && (
                <>
                  <Grid container spacing={2} style={{ marginTop: '8px' }}>
                    <Grid item xs={12} className='mt-3'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Schedule Time</FormLabel>
                      <Box className='p-3 border rounded-md mt-3'>
                        {/*   <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <StaticDateTimePicker orientation='landscape'
                            onChange={(newValue) => handleFormChange("interview_date", newValue)}
                          />
                        </LocalizationProvider> */}
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DateTimePicker
                            renderInput={(props) => <TextField {...props} />}
                            format='DD-MM-YYYY HH:mm:ss'
                            label="DateTimePicker"
                            value={value}
                            onChange={(newValue) => handleFormChange("interview_date", newValue)}


                          />
                        </LocalizationProvider>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Interview Duaration</FormLabel>
                      <Autocomplete
                        disableCloseOnSelect
                        id='combo-box-demo'
                        options={interviewduration}
                        getOptionLabel={option => option.label}
                        onChange={(event, newValue) => handleFormChange('duration', newValue?.id || '')}
                        renderInput={params => <TextField {...params} label='Interview Duaration' />}
                        className='mt-2'

                      />
                    </Grid>

                    <Grid item xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Interviewer</FormLabel>
                      <Autocomplete

                        disableCloseOnSelect
                        id='combo-box-demo'
                        options={interviewer}
                        getOptionLabel={option => option.label}
                        onChange={(event, newValue) => handleFormChange('interviewer_id', newValue?.id || '')}
                        renderInput={params => <TextField {...params} label='Interviewer' />}
                        className='mt-2'


                      />
                    </Grid>
                  </Grid>
                </>
              )}
              {authValue === '2' &&
                <Grid container spacing={2} style={{ marginTop: '8px' }}>
                  <Grid item xs={12}>
                    <FormLabel
                      sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }}
                      className='text-lg'
                    >
                      Reason of Rejection
                    </FormLabel>
                    <Box className='pt-3'>
                      <TextField
                        fullWidth
                        label='Reason of Rejection'
                        name='reason'
                        type='text'
                        InputLabelProps={{ shrink: true }}
                        value={formData.rejection_cause}
                        onChange={e => handleFormChange('rejection_cause', e.target.value)}
                      />
                    </Box>
                  </Grid>
                </Grid>

              }
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button variant='contained' type='submit'>
              Save
            </Button>

            <Button variant='outlined'>
              Cancel
            </Button>

          </DialogActions>
        </form>
      </Dialog>

    </div>
  )
}

export default ProfileDetailsCard
