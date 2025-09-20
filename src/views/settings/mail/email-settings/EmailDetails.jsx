'use client'

// React Imports
import { useState, useEffect } from 'react'
import * as React from 'react';

import { useRouter } from 'next/navigation'

// MUI Imports
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import axios from 'axios'

import Loader from '@components/loder'

// Vars
const initialData = {
  mail_protocol: 'SMTP',
  mail_host: '',
  mail_sender_id: '',
  mail_username: '',
  mail_port: '',
  mail_password: '',
  mail_dispaly_name: '',
  mail_security: "",
  authValue: "Yes",
}

const security = [
  { id: 'None', label: 'None' },
  { id: 'SSL', label: 'SSL' },
  { id: 'TLS', label: 'TLS' },
]


const EmailDetails = () => {
  // States
  const [formData, setFormData] = useState(initialData)

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [authValue, setAuthValue] = useState('Yes');
  const router = useRouter();


  useEffect(() => {
    const fetchEmailData = async () => {
      try {
        const response = await axios.post('/api/settings/email/email-settings');
        const EmailData = response.data.mailData;

        setFormData({
          mail_protocol: EmailData.mail_protocol || 'SMTP',
          mail_host: EmailData.mail_host || '',
          mail_sender_id: EmailData.mail_sender_id || '',
          mail_username: EmailData.mail_username || '',
          mail_port: EmailData.mail_port || '',
          mail_password: EmailData.mail_password || '',
          mail_dispaly_name: EmailData.mail_dispaly_name || '',
          mail_security: EmailData.mail_security || '',
          authValue: EmailData.email_auth || 'Yes',
        });

      } catch (error) {
        console.error('Error fetching opening data:', error);
        setErrorMessage('Unable to fetch opening data');
      } finally {
        setLoading(false); // Set loading to false after data fetch
      }
    };

    fetchEmailData();
  }, []);


  const handleChange = event => {
    setLanguage(event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handelFormSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage('') // Clear previous error message
    setSuccessMessage('') // Clear previous error message
    setLoading(true);

    try {

      const response = await axios.post('/api/settings/email/save-email-settings', formData)

      console.log(response);

      if (response.status === 200) {
        setSuccessMessage(response.data.message)

        // setTimeout(() => {
        //   window.location.reload();
        // }, 200);

      } else {
        setErrorMessage('Unable to Save Data!!')
      }
    } catch (error) {
      console.log(error)
      setErrorMessage('500 SERVER ERRER')
    } finally {
      setLoading(false)
    }

  }


  const [mail_security, setSecurity] = React.useState('');

  const handleSecurityChange = (event, SelectChangeEvent) => {
    setSecurity(event.target.value);
  };






  const handleAuthChange = (event) => {
    setAuthValue(event.target.value);
  };


  const [isNewPasswordShown, setIsNewPasswordShown] = useState(false)
  const handleClickNewShowPassword = () => setIsNewPasswordShown(show => !show)

  if (loading) {
    return <Loader />
  }


  return (

    <form onSubmit={handelFormSubmit} className='p-12 max-is-[800px] border rounded m-5 '>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={12}>
          <div>
            {successMessage && <p className='text-center' style={{ color: 'green' }}>{successMessage}</p>}
            {errorMessage && <p className='text-center' style={{ color: 'red' }}>{errorMessage}</p>}
          </div>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Protocol</FormLabel>
            <RadioGroup
              row
              value={formData.mail_protocol}
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              defaultValue="SMTP"
              onChange={e => handleFormChange('mail_protocol', e.target.value)}
            >
              <FormControlLabel value="SMTP" control={<Radio />} label="SMTP" defaultChecked />

            </RadioGroup>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            fullWidth
            label='Host Name'
            value={formData.mail_host}
            placeholder=''
            onChange={e => handleFormChange('mail_host', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            fullWidth
            label='Port'
            value={formData.mail_port}
            placeholder=''
            onChange={e => handleFormChange('mail_port', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            fullWidth
            label='Default Sender ID'
            value={formData.mail_sender_id}
            placeholder=''
            onChange={e => handleFormChange('mail_sender_id', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            fullWidth
            label='Default Sender Name'
            value={formData.mail_dispaly_name}
            placeholder=''
            onChange={e => handleFormChange('mail_dispaly_name', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>


          <Autocomplete
            disableCloseOnSelect
            id="combo-box-demo"
            options={security}
            getOptionLabel={(option) => option.label}
            onChange={(event, newValue) => handleFormChange('mail_security', newValue?.id || '')}
            value={security.find((security) => security.id === formData.mail_security) || null}
            renderInput={(params) => <TextField {...params} label="Sequrity" />}
            className='mt-2'
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Authentication</FormLabel>
            <RadioGroup
              row
              value={formData.authValue}
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              defaultValue="Yes"

              //onChange={handleAuthChange}
              onChange={(e) => handleFormChange('authValue', e.target.value)}

            >
              <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="No" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>
        {formData.authValue === 'Yes' && (
          <Grid container spacing={5} className='ps-3 pt-3'>
            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                label='User Name'
                value={formData.mail_username}
                placeholder='John'
                onChange={e => handleFormChange('mail_username', e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                label='Password'
                value={formData.mail_password}
                placeholder='Password'
                onChange={e => handleFormChange('mail_password', e.target.value)}

                type={isNewPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={handleClickNewShowPassword}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isNewPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
          </Grid>
        )
        }


        <Grid item xs={12} className='flex gap-4 flex-wrap'>
          <Button variant='contained' type='submit'>
            Update Changes
          </Button>
        </Grid>
      </Grid>
    </form>

  )
}

export default EmailDetails
