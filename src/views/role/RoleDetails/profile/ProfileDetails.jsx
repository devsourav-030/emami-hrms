'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Divider, { dividerClasses } from '@mui/material/Divider';

import ProfileFormDetails from './ProfileFormDetails'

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

const ProfileDetails = () => {
  // States
  const [formData, setFormData] = useState(initialData)
  const [fileInput, setFileInput] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')
  const [language, setLanguage] = useState(['English'])
  const [ChangeDetails, setChangeDetails] = useState(false);

  const handleDelete = value => {
    setLanguage(current => current.filter(item => item !== value))
  }

  const handleChangeDetails = () => {
    setChangeDetails(prevState => !prevState);
  }


  const handleChange = event => {
    setLanguage(event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleFileInputChange = file => {
    const reader = new FileReader()
    const { files } = file.target

    if (files && files.length !== 0) {
      reader.onload = () => setImgSrc(reader.result)
      reader.readAsDataURL(files[0])

      if (reader.result !== null) {
        setFileInput(reader.result)
      }
    }
  }

  const handleFileInputReset = () => {
    setFileInput('')
    setImgSrc('/images/avatars/1.png')
  }


  return (
    <div className='flex flex-col min-bs-[60dvh] relative px-0'>

      {!ChangeDetails ? (
        <Card>
          <CardContent className='mbe-5'>
            <Grid container spacing={0}>
              <Grid item xs={5} md={6} sm={12}>
                <div className='flex max-sm:flex-col items-center'>

                  <div className='flex flex-grow flex-col gap-4'>
                    <img height={250} width={250} className='rounded' src={imgSrc} alt='Profile' />
                    <div className='flex flex-col sm:flex-row gap-4'>
                      <Button component='label' size='small' variant='contained' htmlFor='account-settings-upload-image'>
                        Upload New Photo
                        <input
                          hidden
                          type='file'
                          value={fileInput}
                          accept='image/png, image/jpeg'
                          onChange={handleFileInputChange}
                          id='account-settings-upload-image'
                        />
                      </Button>
                      <Button size='small' variant='outlined' color='error' onClick={handleFileInputReset}>
                        Reset
                      </Button>
                    </div>
                    <Typography variant='p' className='text-sm'>Allowed JPG or PNG. Max size of 800K</Typography>
                  </div>
                  <Divider orientation="vertical" flexItem />
                </div>
              </Grid>
              <Grid items xs={7} md={6} sm={12} className='lg:ps-4 md:ps-4 sm:ps-0'>

                <Typography variant="h6" sx={{ fontWeight: 'bold', paddingTop: 5 }} gutterBottom>
                  About
                </Typography>
                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-user-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Full Name: John Doe</Typography>
                  </Grid>
                </Grid>
                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-profile-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Role: Developer</Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-flag-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Country: India</Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-emphasis-cn' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Language: English</Typography>
                  </Grid>
                </Grid>
                <Typography variant="h6" sx={{ fontWeight: 'bold', paddingTop: 3 }} gutterBottom>
                  Contacts
                </Typography>

                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-phone-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Contact: (+91) 1234567890</Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems="center" spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-mail-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant="body1">Email: John.doe@example.com</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant='contained' type='submit' className='mt-4' onClick={handleChangeDetails} >
                      Change Details
                    </Button>
                  </Grid>

                </Grid>
              </Grid>


            </Grid>


          </CardContent>

        </Card>
      )
        :
        (
          <ProfileFormDetails />
        )
      }
    </div>


  )
}


export default ProfileDetails
