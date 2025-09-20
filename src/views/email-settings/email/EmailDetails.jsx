'use client'

// React Imports
import { useState } from 'react'
import * as React from 'react';


// MUI Imports
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';



// Vars
const initialData = {
  hostName: 'host',
  senderId: 'john.doe@example.com',
  protocol: 'SMTP',
  fullName: 'john',
  port: '8080',
  server: 'AWS',
  password: '******',

}


const EmailDetails = () => {
  // States
  const [formData, setFormData] = useState(initialData)
  const [fileInput, setFileInput] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')
  const [language, setLanguage] = useState(['English'])

  const handleDelete = value => {
    setLanguage(current => current.filter(item => item !== value))
  }

  const handleChange = event => {
    setLanguage(event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }


  const [security, setSecurity] = React.useState('');

  const handleSecurityChange = (event, SelectChangeEvent) => {
    setSecurity(event.target.value);
  };

  function AuthenticationInfo(props) {
    return (
      <Grid container spacing={5} className='ps-3 pt-3'>
        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label='User Name'
            value={formData.fullName}
            placeholder='John'
            onChange={e => handleFormChange('fullName', e.target.value)}
          />
        </Grid>

        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label='Password'
            value={formData.password}
            placeholder='Password'
            onChange={e => handleFormChange('Password', e.target.value)}
          />
        </Grid>
      </Grid>


    );
  }


  const [authValue, setAuthValue] = useState('Yes');

  const handleAuthChange = (event) => {
    setAuthValue(event.target.value);
  };


  return (

    <form onSubmit={e => e.preventDefault()} className='p-12 max-is-[800px] border rounded m-5 '>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={12}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Protocol</FormLabel>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              defaultValue="SMTP"
            >
              <FormControlLabel value="SMTP" control={<Radio />} label="SMTP" defaultChecked />
              <FormControlLabel value="SMTPS" control={<Radio />} label="SMTPS" />
            </RadioGroup>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label='Host Name'
            value={formData.hostName}
            placeholder=''
            onChange={e => handleFormChange('hostName', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label='Port'
            value={formData.port}
            placeholder=''
            onChange={e => handleFormChange('port', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            fullWidth
            label='Default Sender ID'
            value={formData.senderId}
            placeholder=''
            onChange={e => handleFormChange('senderId', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Security Mode</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={security}
              label="Security Mode"
              onChange={handleSecurityChange}
              defaultValue="None"
            >
              <MenuItem value={"None"}>None</MenuItem>
              <MenuItem value={"SSL"}>SSL</MenuItem>
              <MenuItem value={"TLS"}>TLS</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={12}>
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">Authentication</FormLabel>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              defaultValue="Yes"
              onChange={handleAuthChange}

            >
              <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="No" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
        </Grid>
        {
          authValue === 'Yes' && (
            <AuthenticationInfo />
          )
        }



        {/* <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                label='Email Title'
                value={formData.email}
                placeholder='john.doe@gmail.com'
                onChange={e => handleFormChange('email', e.target.value)}
              />
            </Grid> */}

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
