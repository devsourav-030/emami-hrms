'use client'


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
import React, { useState } from 'react'
import { ToWords } from 'to-words';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link'
import DynamicDatePicker from '@/components/date-picker/datePicker'

const ViewltaReimbursement = ({ modedata, data }) => {

  const [mode, setmode] = useState(data.filter((e) => e.id === modedata))



  const router = useRouter()
  const toWords = new ToWords();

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

  const [formData, setFormData] = React.useState({});
  const [userFullName, setuserFullName] = React.useState('');
  const [userJobTitle, setuserJobTitle] = React.useState('');
  const [UserName, setUserName] = React.useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" });
  const [Success, setSuccessMessage] = React.useState("");

  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
    //  console.log(value)
  };


  const handleFormChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(values => ({ ...values, [name]: value }))
  }



  React.useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)

  }, [])

  const handleSubmit = async (e) => {
    const modeid = mode[0].id
    e.preventDefault();
    try {
      const response = await axios.post("/api/self-service/lta-reimbursement/save-lta-hr-reimbursement", {
        modeid,
        updateData,

      });
      window.location.reload()
      setSuccessMessage(response.data.message);
      router.push("/self-service/lta-reimbursement/hr")
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }
  };



  const defaultStatusValue = mode[0].hr_approved;
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue);
  const isReadOnly = selectedStatus?.id === 1;

  return (
    <>
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-3'>LTA Reimbursement -HR Approved</Typography>

      </Box>
      <Divider variant="middle" className='mb-3 mt-3' />
      <Box>

        <form onSubmit={handleSubmit} className='px-6'>

          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12}>
              <Typography component={'p'}>Dear Sir,<br />
                Please reimburse the following expenses incurred by me towards journey
              </Typography>
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
              <TextField
                fullWidth
                placeholder='Your Name'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                name='name'
                value={mode[0].name}
                className='mt-3'

              />
            </Grid>

            <Grid item md={6} sm={12} xs={12} >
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

                name='designation'
                value={mode[0].designation}
                className='mt-3'

              />

            </Grid>
            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From</FormLabel>

              <Box className='mt-3'>
                <DynamicDatePicker

                  defaultValue={new Date(mode[0].to_date).toISOString().slice(0, 10)}
                  name='to_date'
                  label="Custom Date Picker"
                  // value={mode[0].to_date}
                  //inputProps={{ format: 'YYYY/MM/DD' }}
                  inputProps={{ readOnly: true }}
                  required
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>

              <Box className='mt-3'>
                <DynamicDatePicker

                  defaultValue={new Date(mode[0].from_date).toISOString().slice(0, 10)}
                  name='from_date'
                  label="Custom Date Picker"
                  inputProps={{ readOnly: true }}
                  //  value={mode[0].journy_date}
                  //inputProps={{ format: 'YYYY/MM/DD' }}
                  required
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>
              <Box className='mt-3'>
                <DynamicDatePicker
                  defaultValue={new Date(mode[0].journy_date).toISOString().slice(0, 10)}
                  name='from_date'
                  label="Custom Date Picker"
                  inputProps={{ readOnly: true }}
                  //  value={mode[0].journy_date}
                  //inputProps={{ format: 'YYYY/MM/DD' }}
                  required
                />
              </Box>

            </Grid>
            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place of Journey</FormLabel>
              <TextField sx={{ marginTop: 3 }}
                label="Balasore To"
                placeholder="Place of Journey"
                name="place_name"
                type='text'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-road-map-line' />
                    </InputAdornment>
                  )
                }}
                InputLabelProps={{ shrink: true }}
                fullWidth

                value={mode[0].place_name}
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Person</FormLabel>
              <TextField sx={{ marginTop: 3 }} label="No. of Person" name="visitor_number" className='mt-3' fullWidth value={mode[0].visitor_number}
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Expenditure Per Person</FormLabel>
              <TextField
                fullWidth
                placeholder='Train fare AC III tire to and from'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  )
                }}
                name='train_fare'
                value={mode[0].train_fare}

                className='mt-3'

              />
            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                fullWidth
                placeholder='Total Bill Amount'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }} className='mt-3'
                name='total_bill_amount'
                value={(mode[0].train_fare * mode[0].visitor_number)}
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount(In Rupees)</FormLabel>
              <TextField
                fullWidth
                placeholder='Rupees'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }} className='mt-3 mb-5'
                name='rupees'
                value={toWords.convert(Number(mode[0].train_fare * mode[0].visitor_number))}

              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Empcode</FormLabel>
              <TextField
                fullWidth
                placeholder='Empcode'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
                name='empcode'
                value={mode[0].employe_id}

              />
            </Grid>

            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
              <TextField
                fullWidth
                placeholder='SAP ID'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-briefcase-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }}
                className='mt-3'
                name='sap_id'
                value={mode[0].reporting_id}
              />

            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                type='Number'
                placeholder='Enter Mobile Number'
                className='mt-3'

                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-smartphone-line' />
                    </InputAdornment>
                  )
                }}
                name='mobile_number'
                value={mode[0].mobile_number}

              />
            </Grid>

          </Grid>

          <Grid item md={12} sm={12} xs={12} className='mt-10 mb-4'>
            <Divider variant textAlign="center">Hr Approval</Divider>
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
                  }} className='mt-3 mb-3' />
              </Grid>
              <Grid item md={12} sm={6} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                <TextField
                  fullWidth
                  placeholder=' '
                  value={mode[0].hr_comments}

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
                  className='mt-3 mb-3'
                />
              </Grid>
              <Grid item md={12} sm={6} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                <TextField
                  fullWidth
                  placeholder={mode[0].hr_comments}
                  // defaultValue={mode[0].travel[0].hr_comments}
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

                </Grid>

              </Grid>
            </>
          )}




        </form>
        <div style={{ color: "red", textAlign: "center" }}>{errorMessage}</div>
        <div style={{ color: "green", textAlign: "center" }}>{Success}</div>
      </Box>
    </ >
  )
}

export default ViewltaReimbursement
