
'use client'

// React Imports
import { React, useState } from 'react'

import dynamic from 'next/dynamic'

// MUI Imports
import { Typography, Grid, FormLabel, Box, TextField } from '@mui/material'



const RejectAppointment = () => {
  return (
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
            value={''}
          />
        </Box>
      </Grid>
    </Grid>
  )

}

export default RejectAppointment
