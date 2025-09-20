
'use client'

// React Imports
import { React, useState } from 'react'

import dynamic from 'next/dynamic'

// MUI Imports
import { Card, CardContent, Typography, Grid, IconButton } from '@mui/material'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormLabel from '@mui/material/FormLabel'
import Box from '@mui/material/Box'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { StaticDateTimePicker } from '@mui/x-date-pickers/StaticDateTimePicker'
import Autocomplete from '@mui/material/Autocomplete'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false
})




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



const ScheduleAppointment = (interviewer) => {

  return (
    <Grid container spacing={2} style={{ marginTop: '8px' }}>
      <Grid item xs={12} className='mt-3'>
        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Schedule Time</FormLabel>
        <Box className='p-3 border rounded-md mt-3'>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <StaticDateTimePicker orientation='landscape' />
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

          //onChange={(event, newValue) => handleFormChange('vacantForm', newValue?.id || '')}
          renderInput={params => <TextField {...params} label='Interview Duaration' />}
          className='mt-2'
          required
        />
      </Grid>

      <Grid item xs={12}>
        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Interviewer</FormLabel>
        <Autocomplete
          disableCloseOnSelect
          id='combo-box-demo'

          // options={interviewer}
          // getOptionLabel={option => option.label}

          // //onChange={(event, newValue) => handleFormChange('vacantForm', newValue?.id || '')}
          // renderInput={params => <TextField {...params} label='Interviewer' />}

          options={interviewer}
          getOptionLabel={option => option.label}
          onChange={(event, newValue) => handleFormChange('interviewer', newValue?.id || '')}
          renderInput={params => <TextField {...params} label='Interviewer' />}
          className='mt-2'
          multiple
          required
        />
      </Grid>
    </Grid>
  )


}

export default ScheduleAppointment
