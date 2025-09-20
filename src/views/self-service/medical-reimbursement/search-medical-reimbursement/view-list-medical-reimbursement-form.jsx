'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';
import { ToWords } from 'to-words';
// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete } from '@mui/material';
import Divider from '@mui/material/Divider'
import Link from 'next/link'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import StepperComponent from '@components/stepper/stepper'





const ViewMedicalReimbursement = ({ mode }) => {

  // console.log(mode)

  const toWords = new ToWords();



  const steps = ['Approval Request Status', 'HR Approval', 'Account Approval'];

  // Pass validation rules as an array
  const validationRules = [1, mode.hr_approved, mode.account_approved];    // Step 2 is invalid (for example)





  const [words, setWords] = useState(mode.total_bill_amount);

  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" })

  const [successmessage, setsuccessmessage] = useState("")

  const initialData = {
    approvalYear: '',
    totalBillAmount: '',
  };


  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
    // updatedata(updateData);

  };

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

  const defaultStatusValue = mode.hr_approved;
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue);
  const isReadOnly = selectedStatus?.id === 1;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const modeid = mode.mid



    try {
      const response = await axios.post("/api/self-service/medical-reimbursement/save-mr-hr-requisitions", {
        modeid,
        updateData,

      });

      setsuccessmessage(response.data.message)
      // setOpen(false)
      window.location.reload();
    } catch (error) {
      console.log(error);

    }

  };





  return (
    <>
      {/* <Box sx={{ width: '100%' }} className="my-5 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Mediclaim Reimbursement - Approval Status</Typography>
        <Box className='mt-6'>
          <StepperComponent
            steps={steps}
            initialActiveStep={0}
            validationRules={validationRules} // Pass rules as a prop
            failedSteps={[0]}
          />
        </Box>
      </Box> */}
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Mediclaim Reimbursement</Typography>

      </Box>
      <Divider variant="middle" className='mb-2' />
      <Box>

        <form className='px-6' onSubmit={handleSubmit}>

          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12}>
              <Typography component={'p'}>Dear Sir,<br />
                Please reimburse the following expenses incurred by me towards purchasing medicines for myself & my dependants during the year
              </Typography>

            </Grid>
            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Year</FormLabel>
              <TextField
                fullWidth
                value={mode.approva_year}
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
                value={mode.name}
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

            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Enter Designation</FormLabel>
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
                value={mode.designation}

                className='mt-3'

              />

            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                type='Number'
                fullWidth
                placeholder='Enter Bill Amount'
                value={mode.total_bill_amount}
                min={0}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }} className='mt-3'


              />
            </Grid>

            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount(In Rupees)</FormLabel>
              <TextField
                fullWidth
                placeholder='Rupees'
                value={toWords.convert(Number(words))}

                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }} className='mt-3 mb-5' />
            </Grid>
            <Grid item xs={12}>
              {/* <Typography className='font-bold mb-3'>application/pdf</Typography> */}
              <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 0, fontWeight: 600, marginBottom: 3 }} >{mode.madical_file}</Typography>
              <a href={`/upload/medicalfile/${mode.madical_file}`} download={true}>  <Button

                component="label"
                role={undefined}
                variant="contained"
                required
                tabIndex={-1}
                startIcon={<i className='ri-file-download-line' />}
              >
                Download files
              </Button></a>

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
                    onChange={(e => handleFormChange("comments", e.target.value))}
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
                </Grid>
                <Grid item md={12} sm={12} xs={12}>
                  <Box className='flex justify-end align-middle'>

                    {/* <Button variant='outlined' type='submit' className='mt-3 ms-4' >
                      Back
                    </Button> */}
                  </Box>
                </Grid>

              </>)
            } {!isReadOnly && (
              <>
                <Grid item md={12} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                  <Autocomplete
                    options={approvalStatus}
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
                    }} className='mt-3 mb-5' required />
                  <Box className='flex justify-end'>
                    <Button variant='contained' className='mt-3' type='submit'>
                      Submit
                    </Button>
                  </Box>


                </Grid>

              </>
            )}
          </Grid>

          <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{successmessage}</Typography>

        </form>
      </Box>
    </ >
  )
}

export default ViewMedicalReimbursement
