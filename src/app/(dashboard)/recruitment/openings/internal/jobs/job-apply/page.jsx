'use client'

// React Imports
import { useState,useEffect } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import Divider from '@mui/material/Divider'
import FileUploadButton from '@/components/file-upload-button/FileUploadButton';




const RecruitmentOpeningsForm = ({mode}) => {
  const [jobid, setJobid] = useState(0);


  useEffect(( ) => {
    const urlSearchString = window.location.search;   
    const params = new URLSearchParams(urlSearchString);     
    setJobid(params.get('jobid'));        
   
     }, []);


  const handleFileChange = (event) => {
    const files = event.target.files;
    console.log('Selected files:', files);
  };

  return (
    <Card sx={{ width: '100%', maxWidth: 767 }} className='m-auto lg:px-5 lg:py-5 sm:px-2 sm:py-5'>
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-3 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-2'>Job Application Form</Typography>
      </Box>
      <CardContent>
        <form onSubmit={e => e.preventDefault()}>

          <Grid container spacing={5}>
            {/* <Grid items xs={12}>
              <Typography variant='h5' className='capitalize font-semibold text-base ml-5'>
                General Details
              </Typography>
            </Grid> */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='First Name'
                placeholder='Enter Your First Name'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Last Name'
                placeholder='Enter Your Last Name'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                type='email'
                label='Email'
                placeholder='Enter Your Email'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-mail-line' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Phone No.'
                placeholder='Enter Your Mobile'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-phone-fill' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                rows={4}
                multiline
                label='Skillset'
                placeholder='Describe Your Skillset'
                sx={{ '& .MuiOutlinedInput-root': { alignItems: 'baseline' } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-message-2-line' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <FileUploadButton
                buttonText="Upload Resume"
                headingText="Please Upload Your Resume"
                icon={<i className='ri-file-upload-line' />}
                multiple={false}
                containerStyles={{ width: '100%' }}
                className="flex flex-col items-center bg-slate-100 rounded-lg p-12"
                onFileChange={handleFileChange}
              />
            </Grid>

          </Grid>

          <Box className='flex justify-end'>
            <Button variant='contained' className='mt-4'> Submit Application </Button>
            <Link href={`/jobs/${jobid}`} >  
            <Button variant='outlined' type='submit' className='mt-4 ms-4'>
              Back
            </Button>
            </Link>
          </Box>
        </form>
      </CardContent>
    </Card >

  )
}

export default RecruitmentOpeningsForm
