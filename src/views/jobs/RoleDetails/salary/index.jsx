'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Link from 'next/link'
import IconButton from '@mui/material/IconButton'
import Divider, { dividerClasses } from '@mui/material/Divider';

// Vars
const initialData = {
  firstName: 'Indranil',
  lastName: 'Sadhukhan',
  email: 'indra.nil@example.com',
  phoneNumber: '+1 (917) 543-9876',
  address: '123 Main St, New York, NY 10001',
  state: 'New York',
  zipCode: '634880',
  country: 'india',
  language: 'arabic',
  timezone: 'gmt-12',
  currency: 'usd'
}

const languageData = ['English', 'Arabic', 'French', 'German', 'Portuguese']

const Salary = () => {
  // States
  const [formData, setFormData] = useState(initialData)
  const [fileInput, setFileInput] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')
  const [language, setLanguage] = useState(['English'])

  return (
    <div className='flex flex-col min-bs-[60dvh] relative px-0'>
      <Card>
        <CardContent className='mbe-5'>
          <Grid container spacing={0}>
            <Grid item xs={6} md={6} sm={12}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', paddingTop: 3 }} gutterBottom>
                Salary Details
              </Typography>
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-wallet-3-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Salary Currency: Rupee</Typography>
                </Grid>
              </Grid>
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-wallet-3-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Salary: </Typography>
                </Grid>
              </Grid>
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-account-circle-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Account Holder Name: John Doe</Typography>
                </Grid>
              </Grid>
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-wallet-2-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Account Class Type: </Typography>
                </Grid>
              </Grid>
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-bank-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Account Number: </Typography>
                </Grid>
              </Grid>
            </Grid>

            <Grid items xs={6} md={6} sm={12} className='lg:ps-6 md:ps-4 sm:ps-0 border-l-2 border-gray-200 pt-8'>


              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-calendar-schedule-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Pay Frequency: Monthly</Typography>
                </Grid>
              </Grid>

              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-bank-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Bank Name: </Typography>
                </Grid>
              </Grid>

              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-calendar-event-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Account Holding Since: </Typography>
                </Grid>
              </Grid>

              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <IconButton size='small' className='text-facebook'>
                    <i className='ri-bank-card-line' />
                  </IconButton>
                </Grid>
                <Grid item xs>
                  <Typography variant="body1">Account Type: </Typography>
                </Grid>
              </Grid>


            </Grid>
          </Grid>
        </CardContent>

      </Card>
    </div>


  )
}


export default Salary
