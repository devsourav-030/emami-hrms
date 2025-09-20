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
import { FormLabel, Divider } from '@mui/material';
import axios from 'axios';


// Internal component imports
import InputAdornment from '@mui/material/InputAdornment'

import Link from '@components/Link';

import DynamicDatePicker from '@/components/date-picker/datePicker'

const ViewVehicleRequirementSlip = ({ mode }) => {

  const router = useRouter()



  const reasons = [
    { label: 'Personal' },
    { label: 'Official' },

  ]

  const approvalStatus = [
    {
      label: "Pending",
      id: 0
    },
    {
      label: "approved",
      id: 1
    },
    {
      label: "Rejected",
      id: 2
    },
  ]

  // const [userFullName, setuserFullName] = useState('');
  // const [userJobTitle, setuserJobTitle] = useState('');
  // const [UserName, setUserName] = useState('');
  // const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [successmessage, setSuccessMessage] = useState('');
  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" });

  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
  };

  const [info, setInfo] = useState(
    {
      purpose: "",
      visitor_number: "",
      journy_date: "",
      return_date: "",
      reason: "",
      starting_from: "",
      destination_to: "",
      distance: "",
    }
  );

  useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);


    setuserReportingSAPEmpId(token.userReportingSAPEmpId)

  }, [])


  const handleInput = (field, value) => {
    setInfo({ ...info, [field]: value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const modeid = mode.id

    try {
      const response = await axios.post("/api/self-service/vehicle-requirement/save-vehicle-requirement-slip-hr", {

        updateData,
        modeid,


      });

      setSuccessMessage(response.data.message)


    } catch (error) {
      setErrorMessage("Login Failed");

      // router.push('/vehicle-requirement');
    }
  }

  const defaultStatusValue = mode.hr_approved;
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue);
  const isReadOnly = selectedStatus?.id === 1;


  return (

    <Box>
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
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Name" name="requester_name" fullWidth value={mode.name} inputProps={{ readOnly: true }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Designation</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Designation" name="requester_designation" fullWidth value={mode.designation} inputProps={{ readOnly: true }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Purpose of Visit</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Purpose of Visit" name="purpose" fullWidth value={mode.purpose} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Person</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="No. of Person" name="visitor_number" fullWidth value={mode.visitor_number} />
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Going Time</FormLabel>
            <Box className='mt-3'>
              <DynamicDatePicker

                defaultValue={new Date(mode.journy_date).toISOString().slice(0, 10)}
                name='journy_date'
                label="Journy Date"
                inputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Time</FormLabel>
            <Box className='mt-3'>
              <DynamicDatePicker
                defaultValue={new Date(mode.return_date).toISOString().slice(0, 10)}
                name='return_date'
                label="Return Date"
                inputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Reason</FormLabel>
            {/* <Autocomplete
                disableCloseOnSelect
                id="combo-box-demo"
                name="reason"
                options={reasons}
                onChange={(event, newValue) => handleInput('reason', newValue.label)}
                renderInput={(params) => <TextField sx={{ marginTop: 3 }} {...params} label="Personal / Official" />}
              /> */}
            <TextField sx={{ marginTop: 3 }} label="Reason" name="reason" fullWidth value={mode.reason} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Starting From</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Starting From" name="starting_from" fullWidth value={mode.starting_from} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Destination To</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Destination To" name="destination_to" fullWidth value={mode.destination_to} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Distance</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Total KM Running" name="distance" fullWidth value={mode.distance} />
          </Grid>
          <Grid item md={12} sm={12} xs={12} className='mt-10 mb-4'>
            <Divider variant textAlign="center">HR Approval</Divider>
          </Grid>
          {isReadOnly && (
            <>
              <Grid item md={12} sm={12} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                <TextField
                  fullWidth
                  placeholder='status'
                  value='Approved'
                  InputProps={{
                    readOnly: true
                  }} className='mt-3 mb-5' />
              </Grid>
              <Grid item md={12} sm={6} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                <TextField
                  fullWidth
                  placeholder=' '
                  value={mode.hr_comments}

                  multiline
                  maxRows={4}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-message-3-line' />
                      </InputAdornment>
                    ),

                    readOnly: true,

                  }} className='mt-3 mb-5' />
                <Grid item xs={12} className='flex justify-end align-middle'>
                </Grid>

              </Grid>
            </>)
          }

          {!isReadOnly && (

            <>

              <Grid item md={12} sm={12} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                <Autocomplete
                  options={approvalStatus.filter((option) => option.label !== "Pending")}
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  defaultValue={selectedStatus}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      handleFormUpdateChange('approvalStatus', newValue.id);
                    }
                  }}
                  renderInput={(params) => <TextField {...params} label="Status" />}
                  className="mt-2"
                />
              </Grid>
              <Grid item md={12} sm={6} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                <TextField
                  fullWidth
                  placeholder={mode.hr_comments}

                  // defaultValue={mode.travel[0].hr_comments}
                  value={updateData.comments}

                  onChange={(e => handleFormUpdateChange("comments", e.target.value))}
                  multiline
                  maxRows={4}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-message-3-line' />
                      </InputAdornment>
                    )
                  }} className='mt-3 mb-5' />
                <Grid item xs={12} className='flex justify-end align-middle'>
                  <Button variant='contained' type='submit' > Submit </Button>
                  <Link href={'/self-service/vehicle-requirement/hr'}>
                    <Button variant='outlined' type='submit' className='ms-3'>
                      Back
                    </Button></Link>
                </Grid>

              </Grid>
            </>
          )}





          {/* <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
              <Link href="/self-service/vehicle-requirement"><Button variant='outlined'>
                Back
              </Button></Link>
            </Grid> */}
        </Grid >
      </form >
    </Box >

  )
}

export default ViewVehicleRequirementSlip;

