'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import Link from 'next/link'

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';


import StepperComponent from '@/components/stepper/stepper'

const ViewMedicalReimbursement = ({ applicationDeteils, medicalFiles, approvalHistory }) => {
  console.log(medicalFiles);


  const toWords = new ToWords();

  const steps = approvalHistory.map(entry => `${entry.prefix} ${entry.firstname} ${entry.lastname} (${entry.job_title})`);

  // Generate validationRules array dynamically
  const validationRules = approvalHistory.map(entry => entry.status_name);
  const statusCode = approvalHistory.map(entry => entry.is_approved);

  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [words, setWords] = useState(applicationDeteils[0].total_bill_amount);

  const initialData = {
    approvalYear: '',
    totalBillAmount: '',
  };

  const [formData, setFormData] = useState(initialData);


  const filePath = `/upload/medicalfile/`

  return (
    <>
      <Box sx={{ width: '100%' }} className='my-2 '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
          Medical Reimbursement - Approval Status
        </Typography>
        <Box className='mt-6'>
          <StepperComponent
            steps={steps}
            initialActiveStep={0}
            validationRules={validationRules} // Pass rules as a prop
            failedSteps={[0]}
          />
        </Box>
      </Box>
      <Divider variant='middle' className='my-8' />
      <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-4'>
          Medical Reimbursement
        </Typography>
      </Box>

      <Box>
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <form className='px-6'>
          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12}>
              <Typography component={'p'}>
                Dear Sir,
                <br />
                Please reimburse the following expenses incurred by me towards purchasing medicines for myself & my
                dependants during the year
              </Typography>
            </Grid>
            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Year</FormLabel>

              <TextField
                fullWidth
                value={applicationDeteils[0].approva_year}
                placeholder='Your Name'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-calendar-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Your Name</FormLabel>
              <TextField
                fullWidth
                value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
                placeholder='Your Name'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
              <TextField
                fullWidth
                placeholder='Enter Designation'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-briefcase-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                value={applicationDeteils[0].job_title}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                type='Number'
                fullWidth
                placeholder='Enter Bill Amount'
                value={applicationDeteils[0].total_bill_amount}
                min={0}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount(In Rupees)</FormLabel>
              <TextField
                fullWidth
                placeholder='Rupees'

                value={toWords.convert(Number(words))}

                // value=""
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
              />
            </Grid>
            const filePath = `/upload/medicalfile/`
            <Grid item xs={12}>
              
                  <a href={filePath} download={filePath}>
                    <Button
                      component='label'
                      role={undefined}
                      variant='contained'
                      required
                      tabIndex={-1}
                      startIcon={<i className='ri-file-download-line' />}
                    >
                      Download files
                    </Button>
                  </a>

                  <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                    {mode.madical_file}
                  </Typography>
               
            </Grid> 
          </Grid>


        </form>
      </Box>
    </>
  )
}

export default ViewMedicalReimbursement
