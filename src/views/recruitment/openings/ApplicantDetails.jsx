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
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { StaticDateTimePicker } from '@mui/x-date-pickers/StaticDateTimePicker'
import Autocomplete from '@mui/material/Autocomplete'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false
})


const vacant = [
  {
    id: 1,
    label: 'hr'
  },
  {
    id: 2,
    label: 'hr'
  }
]

const ProfileDetailsCard = () => {
  const details = {
    sr0: 4,
    firstName: 'Debasish',
    lastName: 'Dasgupta',
    email: 'debasishdasgupta1987@gmail.com',
    phone: '9614928709',
    skillSet: 'asasasa',
    applicationDate: '2024-11-29'
  }

    
     const [authValue, setAuthValue] = useState('1')

     const handleAuthChange = event => {
       setAuthValue(event.target.value)
     }

    
    
  return (
    <div style={{ padding: '20px' }} className='flex flex-wrap justify-around'>
      <Card className='max-w-screen-sm mb-6'>
        <CardContent>
          {/* Header */}
          <Typography variant='h4' gutterBottom style={{ fontWeight: 'bold', color: '#1976d2' }}>
            Applicant Details
          </Typography>

          <Grid container spacing={2} style={{ marginTop: '8px' }}>
            <Grid item xs={12} sm={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>First Name:</strong> {details.firstName}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>Last Name:</strong> {details.lastName}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>Email:</strong> {details.email}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>Phone:</strong> {details.phone}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>Skill Set:</strong> {details.skillSet}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={12}>
              <Typography variant='body1' className='text-lg'>
                <strong className='text-gray-800'>Application Date:</strong> {details.applicationDate}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card className='max-w-screen-sm'>
        <CardContent>
          {/* Header */}
          <Typography variant='h4' gutterBottom style={{ fontWeight: 'bold', color: '#1976d2' }}>
            Applicant Selection
          </Typography>

          <Grid container spacing={2} style={{ marginTop: '8px' }}>
            <Grid item xs={12} sm={12}>
              <FormControl>
                <FormLabel id='demo-row-radio-buttons-group-label' className='font-bold text-lg text-gray-900'>
                  Selection Status
                </FormLabel>
                <RadioGroup
                  row
                  aria-labelledby='demo-row-radio-buttons-group-label'
                  name='row-radio-buttons-group'
                  defaultValue='1'
                  onChange={handleAuthChange}
                >
                  <FormControlLabel value='1' control={<Radio />} label='Schedule Appointment' />
                  <FormControlLabel value='0' control={<Radio />} label='Rejected' />
                </RadioGroup>
              </FormControl>
            </Grid>
            {authValue === '1' && (
              <>
                <Grid item xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vacant From</FormLabel>
                  <Autocomplete
                    disableCloseOnSelect
                    id='combo-box-demo'
                    options={vacant}
                    getOptionLabel={option => option.label}
                    onChange={(event, newValue) => handleFormChange('vacantForm', newValue?.id || '')}
                    renderInput={params => <TextField {...params} label='Vacant From' />}
                    className='mt-2'
                    required
                  />
                </Grid>
                <Grid item xs={12} className='mt-3'>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Schedule Time</FormLabel>
                  <Box className='p-3 border rounded-md mt-3'>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <StaticDateTimePicker orientation='landscape' />
                    </LocalizationProvider>
                  </Box>
                </Grid>
              </>
            )}
            {authValue === '0' && (
              <Grid item xs={12}>
                <FormLabel
                  sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }}
                  className='text-lg'
                >
                  Reason of Rejection
                </FormLabel>
                <Box className='pt-3'>
                  <TinyMceEditor
                    value={' '} // Editor content
                    init={{
                      menubar: false,
                      plugins: [
                        'advlist',
                        'anchor',
                        'autolink',
                        'link',
                        'lists',
                        'searchreplace',
                        'table',
                        'wordcount',
                        'code',
                        'directionality'
                      ],
                      toolbar:
                        'undo redo | blocks | ' +
                        'bold italic underline forecolor | alignleft aligncenter ' +
                        'alignright alignjustify | bullist numlist outdent indent | ' +
                        'code directionality media table preview image emoticons',
                      content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                    }}
                    //onEditorChange={content => handleFormChange('remarks', content)}
                  />
                </Box>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>
    </div>
  )
}

export default ProfileDetailsCard
