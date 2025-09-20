'use client'

/* MUI Imports */
import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Divider, FormLabel, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import axios from 'axios';

// Internal component imports
import dayjs from 'dayjs';
import InputAdornment from '@mui/material/InputAdornment'

import Link from '@components/Link';
import DynamicDatePicker from '@/components/date-picker/datePicker'
import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'

import Loader from '@/components/loder';

const VehicleRequirementSlip = () => {
  const router = useRouter()

  const initialData = {
    purpose: "",
    visitor_number: "",
    journy_date: "",
    journy_start_on: "",
    train_number: "",
    starting_from: "",
    destination_to: "",
    return_visitor_number: "",
    return_journy_date: "",
    return_journy_start_on: "",
    return_train_number: "",
    return_starting_from: "",
    return_destination_to: "",
  }


  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errormessage, setErrorMessage] = useState('');
  const [successmessage, setSuccessMessage] = useState('');
  const [department, setDepartment] = useState([]);
  const [email, setemail] = useState("")
  const [mobilenumber, setMobilenumber] = useState("")
  const [designation, setDesignation] = useState("")
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({})
  const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
  const token = JSON.parse(window.localStorage.getItem('tokenData'));

  useEffect(() => {
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setuserBusinessUnitId(token.userBusinessUnitId);
    setemail(token.userEmail)
    setDepartment(token.userDepartment)
    setMobilenumber(token.userMobile)
    setDesignation(token.userJobTitle)
  }, [])

  const handleInput = (field, value) => {
    setFormData({ ...formData, [field]: value })
    setErrors({ ...errors, [field]: '' })
  }

  const validateForm = () => {
    const newErrors = {};

    // Validate Purpose
    if (!formData.purpose || !formData.purpose.trim()) {
      newErrors.purpose = "Purpose is required.";
    }

    // Validate Visitor Number (Onward)
    if (!formData.visitor_number || formData.visitor_number <= 0) {
      newErrors.visitor_number = "Number of passengers is required.";
    }

    // Validate Journey Date (Onward)
    if (!formData.journy_date) {
      newErrors.journy_date = "Journey date is required.";
    }

    // Validate Journey Start Time (Onward)
    if (!formData.journy_start_on) {
      newErrors.journy_start_on = "Journey start time is required.";
    }



    // Validate Pickup Location (Onward)
    if (!formData.starting_from || !formData.starting_from.trim()) {
      newErrors.starting_from = "Pickup location is required.";
    }

    // Validate Drop Location (Onward)
    if (!formData.destination_to || !formData.destination_to.trim()) {
      newErrors.destination_to = "Drop location is required.";
    }

    // Validate Visitor Number (Return)
    if (!formData.return_visitor_number || formData.return_visitor_number <= 0) {
      newErrors.return_visitor_number = "Number of return passengers is required.";
    }

    // Validate Journey Date (Return)
    if (!formData.return_journy_date) {
      newErrors.return_journy_date = "Return journey date is required.";
    }

    // Validate Journey Start Time (Return)
    if (!formData.return_journy_start_on) {
      newErrors.return_journy_start_on = "Return journey start time is required.";
    }


    // Validate Pickup Location (Return)
    if (!formData.return_starting_from || !formData.return_starting_from.trim()) {
      newErrors.return_starting_from = "Return pickup location is required.";
    }

    // Validate Drop Location (Return)
    if (!formData.return_destination_to || !formData.return_destination_to.trim()) {
      newErrors.return_destination_to = "Return drop location is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const formatDate = (date) => {
    if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
      return date; // Already in correct format
    } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
    } else {
      return null; // Handle invalid dates gracefully
    }
  };

  const formatDateTime = (date) => {
    if (dayjs(date, 'YYYY-MM-DD HH:mm:ss', true).isValid()) {
      return date; // Already in correct format
    } else if (dayjs(date, 'DD-MM-YYYY HH:mm:ss', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY HH:mm:ss').format('YYYY-MM-DD HH:mm:ss'); // Convert to correct format
    } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD HH:mm:ss'); // Convert date without time
    } else {
      return null; // Handle invalid dates gracefully
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return
    formData.employee_id = UserName;
    formData.module_id = 18;
    formData.userBusinessUnitId = userBusinessUnitId;
    formData.journy_date = formatDate(formData.journy_date);
    formData.journy_start_on = formatDateTime(formData.journy_start_on);
    formData.return_journy_date = formatDate(formData.return_journy_date);
    formData.return_journy_start_on = formatDateTime(formData.return_journy_start_on);
    formData.userBusinessUnitId = token.userBusinessUnitId;
    formData.userFunctionHead = token.userFunctionHead;
    formData.userDepartmentHead = token.userDepartmentHead;
    formData.userSectionHead = token.userSectionHead;

    try {
      setLoading(true);
      const response = await axios.post("/api/self-service/vehicle-requirement/save", formData);

      setSuccessMessage('')
      setErrorMessage('')

      if (response.data.status === 200) {
        setLoading(false);
        setSuccessMessage(response.data.message);
        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    } finally {
      setLoading(false);
    }
  }


  if (loading) {
    return <Loader />;
  }


  return (
    <Box className='mb-5 mx-auto p-5'>
      <Box className='flex justify-center'>
        <Grid container spacing={0} className='p-0 m-0'>
          <Grid item xs={12}>
            <Box className='flex justify-between ml-5'>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                Vehicle Requirement
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
      {/* Form Section */}
      <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
      <div style={{ color: "green", textAlign: "center" }}> {successmessage} </div>
      <form className='flex justify-center' onSubmit={handleSubmit}>
        <Grid container spacing={5} className='p-5'>
          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Emp Code</FormLabel>
            <TextField
              fullWidth
              placeholder='SAP ID'
              value={token.userEmployeeID}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-id-card-line' />
                  </InputAdornment>
                )
              }}
              className='mt-3'
              autoComplete='off'
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
            <TextField
              fullWidth
              placeholder='SAP ID'
              value={UserName}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-info-card-line' />
                  </InputAdornment>
                )
              }}
              className='mt-3'
              autoComplete='off'
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="requester_name" fullWidth
              autoComplete='off' value={userFullName} inputProps={{ readOnly: true }} InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-account-circle-2-line' />
                  </InputAdornment>
                )
              }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Designation</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="requester_designation" fullWidth
              autoComplete='off' value={userJobTitle} inputProps={{ readOnly: true }} InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-briefcase-line' />
                  </InputAdornment>
                )
              }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="requester_designation" fullWidth
              autoComplete='off' value={department} inputProps={{ readOnly: true }} InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-briefcase-line' />
                  </InputAdornment>
                )
              }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Contact No.</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="requester_contact" fullWidth
              autoComplete='off' value={mobilenumber} inputProps={{ readOnly: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-contacts-book-3-line' />
                  </InputAdornment>
                )
              }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Purpose of Visit</FormLabel>

            <FormControl fullWidth sx={{ marginTop: 3 }}>

              <Select

                //label='purpose'
                value={formData.purpose}
                onChange={e => handleInput('purpose', e.target.value)}
              >
                <MenuItem value='Personal'>Personal</MenuItem>
                <MenuItem value='Official'>Official</MenuItem>

              </Select>
            </FormControl>
          </Grid>
          {/*===========Details of Onward journey============*/}
          <Grid item md={12} sm={12} xs={12} className='mt-5'>
            <Divider><Typography color="secondary" className='font-medium'>Details of Onward journey</Typography></Divider>
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="visitor_number" fullWidth
              autoComplete='off' value={formData.visitor_number} onChange={(e) => handleInput("visitor_number", e.target.value > 0 ? e.target.value : "")}
              InputProps={{

              }} required
              error={!!errors.visitor_number}
              helperText={errors.visitor_number}
            />
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

            <Box className='mt-3'>
              <DynamicDatePicker

                // defaultValue="2023-12-19"
                name='journy_date'
                label="Journy Date"
                value={formData.journy_date}

                //inputProps={{ format: 'YYYY/MM/DD' }}
                onChange={(e) => handleInput("journy_date", e.target.value)}
                required
                error={!!errors.journy_date}
                helperText={errors.journy_date}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>
            <Box className='mt-3'>
              <DynamicDateTimePicker

                // defaultValue="2023-12-19"
                name='journy_start_on'
                label="Journey Start Time"
                value={formData.journy_start_on}
                onChange={(e) => handleInput("journy_start_on", e.target.value)}
                required
                error={!!errors.journy_start_on}
                helperText={errors.journy_start_on}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
            <TextField sx={{ marginTop: 3 }} type='text' name="train_number" fullWidth
              autoComplete='off' value={formData.train_number} onChange={(e) => handleInput("train_number", e.target.value > 0 ? e.target.value : "")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-train-line' />
                  </InputAdornment>
                )
              }}
              error={!!errors.train_number}
              helperText={errors.train_number}
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="starting_from" fullWidth
              autoComplete='off' value={formData.starting_from} onChange={(e) => handleInput("starting_from", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-map-pin-line' />
                  </InputAdornment>
                )
              }}
              error={!!errors.starting_from}
              helperText={errors.starting_from}
              required />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="destination_to" fullWidth
              autoComplete='off' value={formData.destination_to} onChange={(e) => handleInput("destination_to", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-map-pin-line' />
                  </InputAdornment>
                )
              }} required
              error={!!errors.destination_to}
              helperText={errors.destination_to}
            />
          </Grid>
          {/*===========Details of Return journey============*/}
          <Grid item md={12} sm={12} xs={12} className='mt-5'>
            <Divider><Typography color="secondary" className='font-medium'>Details of Return journey</Typography></Divider>
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Passenger</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="No. of Passenger" type='number' name="return_visitor_number" fullWidth
              autoComplete='off' value={formData.return_visitor_number} onChange={(e) => handleInput("return_visitor_number", e.target.value > 0 ? e.target.value : "")}
              required error={!!errors.return_visitor_number}
              helperText={errors.return_visitor_number} />
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>

            <Box className='mt-3'>
              <DynamicDatePicker

                // defaultValue="2023-12-19"
                name='return_journy_date'
                label="Journy Date"
                value={formData.return_journy_date}
                error={!!errors.return_journy_date}
                helperText={errors.return_journy_date}

                //inputProps={{ format: 'YYYY/MM/DD' }}
                onChange={(e) => handleInput("return_journy_date", e.target.value)}
                required
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Arival Date & Time</FormLabel>
            <Box className='mt-3'>
              <DynamicDateTimePicker
                name='return_journy_start_on'
                label="Arival Date & Time"
                value={formData.return_journy_start_on}
                onChange={(e) => handleInput("return_journy_start_on", e.target.value)}
                required
                error={!!errors.return_journy_start_on}
                helperText={errors.return_journy_start_on}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Train Number</FormLabel>
            <TextField sx={{ marginTop: 3 }} type='text' name="return_train_number" fullWidth
              autoComplete='off' value={formData.return_train_number} onChange={(e) => handleInput("return_train_number", e.target.value > 0 ? e.target.value : "")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-train-line' />
                  </InputAdornment>
                )
              }}
              error={!!errors.return_train_number}
              helperText={errors.return_train_number}
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Pickup Location</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="return_starting_from" fullWidth
              autoComplete='off' value={formData.return_starting_from} onChange={(e) => handleInput("return_starting_from", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-map-pin-line' />
                  </InputAdornment>
                )
              }}
              error={!!errors.return_starting_from}
              helperText={errors.return_starting_from}
              required />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Drop Location</FormLabel>
            <TextField sx={{ marginTop: 3 }} name="return_destination_to" fullWidth
              autoComplete='off' value={formData.return_destination_to} onChange={(e) => handleInput("return_destination_to", e.target.value)}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-map-pin-line' />
                  </InputAdornment>
                )
              }}
              error={!!errors.return_destination_to}
              helperText={errors.return_destination_to}
              required />
          </Grid>
          {/*===========Details of Submission============*/}
          <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
            <Button variant='contained' type='submit'>
              Submit
            </Button>
          </Grid>
        </Grid >
      </form >

    </Box >
  )
}

export default VehicleRequirementSlip;
