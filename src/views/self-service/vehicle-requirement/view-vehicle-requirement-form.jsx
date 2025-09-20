'use client'

/* MUI Imports */
import { useState, useEffect } from 'react';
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
import Link from '@components/Link';
import { useRouter } from 'next/navigation';
import StepperComponent from '@components/stepper/stepper'
import DynamicDatePicker from '@/components/date-picker/datePicker'




const ViewVehicleRequirementSlip = ({ modedata, data }) => {
  const router = useRouter()

  const [mode, setmode] = useState(data[modedata])



  const reasons = [
    { label: 'Personal' },
    { label: 'Official' },

  ]

  const steps = ['Approval Request Status', 'HR Approval'];
  const validationRules = [1, mode.hr_approved];

  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [successmessage, setSuccessMessage] = useState('');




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

    try {
      const response = await axios.post("/api/self-service/vehicle-requirement/save-vehicle-requirement-slip", {

        info,
        userFullName,
        userJobTitle,
        UserName,
        userReportingSAPEmpId


      });
      setSuccessMessage(response.data.message)
      router.push("/self-service/vehicle-requirement")

    } catch (error) {
      setErrorMessage("Login Failed");
      // router.push('/vehicle-requirement');
    }


  }

  return (
    <Box>
      <Box className='flex justify-center'>
        <Grid container spacing={0} className='p-0 m-0'>
          <Grid item xs={12}>
            <Box sx={{ width: '100%' }} className="my-5 ">
              <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>Vehicle Requisition Slip - Approval Status</Typography>
              <Box className='mt-6'>
                <StepperComponent
                  steps={steps}
                  initialActiveStep={0}
                  validationRules={validationRules} // Pass rules as a prop
                  failedSteps={[0]}
                />
              </Box>
            </Box>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-6">
              <Typography className='capitalize font-semibold text-xl text-primary ms-5'>Vehicle Requisition Slip</Typography>
            </Box>
            <Box>
              <Divider variant="middle" className='my-5' />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Form Section */}
      <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
      <div style={{ color: "red", textAlign: "center" }}> {successmessage} </div>
      <form className='flex justify-center' onSubmit={handleSubmit}>
        <Grid container spacing={5} className='p-5'>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Name" name="requester_name" fullWidth value={userFullName} inputProps={{ readOnly: true }} />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Designation</FormLabel>
            <TextField sx={{ marginTop: 3 }} label="Designation" name="requester_designation" fullWidth value={userJobTitle} inputProps={{ readOnly: true }} />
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
            {/* <TextField sx={{ marginTop: 3 }} label="Going Time" name="journy_date" type='date' InputLabelProps={{ shrink: true }} fullWidth value={new Date(mode.journy_date).toISOString().slice(0, 10)} onChange={(e) => handleInput("journy_date", e.target.value)} /> */}
            <Box className='mt-3'>
              <DynamicDatePicker
                defaultValue={new Date(mode.journy_date)}
                name='journy_date'
                label='Journy Date'
                inputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Time</FormLabel>
            {/* <TextField sx={{ marginTop: 3 }} label="Return Time" name="return_date" type='date' InputLabelProps={{ shrink: true }} fullWidth value={new Date(mode.return_date).toISOString().slice(0, 10)} onChange={(e) => handleInput("return_date", e.target.value)} /> */}
            <Box className='mt-3'>
              <DynamicDatePicker
                defaultValue={new Date(mode.return_date)}
                name='return_date'
                label='Return Date'
                inputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
          <Grid item md={6} sm={6} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Reason</FormLabel>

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

