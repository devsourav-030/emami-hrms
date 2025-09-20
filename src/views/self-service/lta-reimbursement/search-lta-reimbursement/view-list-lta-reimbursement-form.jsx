'use client'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete } from '@mui/material'
import Divider from '@mui/material/Divider'
import React from 'react'
import { ToWords } from 'to-words'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import StepperComponent from '@components/stepper/stepper'
import DynamicDatePicker from '@/components/date-picker/datePicker'
const ViewltaReimbursement = ({ mode }) => {
  // console.log(mode)

  const router = useRouter()
  const toWords = new ToWords()

  const steps = ['Approval Request Sent', 'HR Approval', 'Account Approval']

  // Pass validation rules as an array
  const validationRules = [1, mode.hr_approved, mode.account_approved] // Step 2 is invalid (for example)

  const [formData, setFormData] = React.useState({})
  const [userFullName, setuserFullName] = React.useState('')
  const [userJobTitle, setuserJobTitle] = React.useState('')
  const [UserName, setUserName] = React.useState('')
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = React.useState('')
  const [errorMessage, setErrorMessage] = React.useState('')
  const [updateData, setUpdateData] = React.useState({ comments: '', approvalStatus: '' })
  const [Success, setSuccessMessage] = React.useState('')

  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value })
  }

  const approvalStatus = [
    {
      label: 'Pending',
      id: 0
    },
    {
      label: 'approved',
      id: 1
    },
    {
      label: 'Rejected',
      id: 2
    }
  ]

  const defaultStatusValue = mode.hr_approved
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue)
  const isReadOnly = selectedStatus?.id === 1

  React.useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'))
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname)
    setuserJobTitle(token.userJobTitle)
    setUserName(token.username)
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)
  }, [])

  const handleSubmit = async e => {
    const modeid = mode.id
    e.preventDefault()
    try {
      const response = await axios.post('/api/self-service/lta-reimbursement/save-lta-hr-reimbursement', {
        modeid,
        updateData
      })

      setSuccessMessage(response.data.message)
      window.location.reload()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      {/* // <Card className=' m-auto p-4 mt-6'> */}
      {/* <Box sx={{ width: '100%' }} className="my-5 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>LTA Reimbursement - Approval Status</Typography>
        <Box className='mt-6'>
          <StepperComponent
            steps={steps}
            initialActiveStep={0}
            validationRules={validationRules} // Pass rules as a prop
            failedSteps={[0]}
          />
        </Box>
      </Box> */}
      <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle mt-5 '>
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>LTA Reimbursement</Typography>
      </Box>
      <Divider variant='middle' className='mb-2' />
      <CardContent>
        <form className='px-6' onSubmit={handleSubmit}>
          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12}>
              <Typography component={'p'}>
                Dear Sir,
                <br />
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
                value={mode.name}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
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
                value={mode.designation}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From</FormLabel>

              <Box className='mt-3'>
                <DynamicDatePicker
                  defaultValue={new Date(mode.to_date).toISOString().slice(0, 10)}
                  name='to_date'
                  label='Custom Date Picker'
                  inputProps={{ readOnly: true }}
                  // value={mode.to_date}
                  //inputProps={{ format: 'YYYY/MM/DD' }}

                  required
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>

              <Box className='mt-3'>
                <DynamicDatePicker
                  defaultValue={new Date(mode.from_date).toISOString().slice(0, 10)}
                  name='from_date'
                  label='Custom Date Picker'
                  inputProps={{ readOnly: true }}
                  // value={mode.from_date}
                  //inputProps={{ format: 'YYYY/MM/DD' }}
                  required
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>
              {/* <TextField sx={{ marginTop: 3 }} label="Journey Time" name="journy_date" type='date' InputLabelProps={{ shrink: true }} fullWidth value={new Date(mode.journy_date).toISOString().slice(0, 10)}
              /> */}
              <DynamicDatePicker
                defaultValue={new Date(mode.journy_date).toISOString().slice(0, 10)}
                name='journy_date'
                label='Journey Time'
                inputProps={{ readOnly: true }}
                // value={mode.from_date}
                //inputProps={{ format: 'YYYY/MM/DD' }}
                required
              />
            </Grid>
            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place of Journey</FormLabel>
              <TextField
                sx={{ marginTop: 3 }}
                label='Balasore To'
                placeholder='Place of Journey'
                name='place_name'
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
                value={mode.place_name}
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Person</FormLabel>
              <TextField
                sx={{ marginTop: 3 }}
                label='No. of Person'
                name='visitor_number'
                className='mt-3'
                fullWidth
                value={mode.visitor_number}
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                Expenditure Per Person(Train fare AC III tire to and from)
              </FormLabel>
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
                value={mode.train_fare}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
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
                }}
                className='mt-3'
                name='total_bill_amount'
                value={mode.train_fare * mode.visitor_number}
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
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
                }}
                className='mt-3 mb-5'
                name='rupees'
                value={toWords.convert(Number(mode.train_fare * mode.visitor_number))}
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
                value={mode.employe_id}
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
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
                value={mode.reporting_id}
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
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
                value={mode.mobile_number}
              />
            </Grid>
            <Grid item md={12} sm={12} xs={12} className='mt-10 mb-4'>
              <Divider variant textAlign='center'>
                HR Approval
              </Divider>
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
                    }}
                    className='mt-3 mb-5'
                  />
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

                      readOnly: true
                    }}
                    className='mt-3 mb-5'
                  />
                  <Grid item xs={12} className='flex justify-end align-middle'></Grid>
                </Grid>
              </>
            )}

            {!isReadOnly && (
              <>
                <Grid item md={12} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                  <Autocomplete
                    options={approvalStatus}
                    // options={approvalStatus.filter((option) => option.label !== "Pending")}
                    getOptionLabel={option => option.label}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    defaultValue={selectedStatus}
                    onChange={(event, newValue) => {
                      if (newValue) {
                        handleFormUpdateChange('approvalStatus', newValue.id)
                      }
                    }}
                    renderInput={params => <TextField {...params} label='Status' />}
                    className='mt-2'
                  />
                </Grid>
                <Grid item md={12} sm={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                  <TextField
                    fullWidth
                    placeholder={mode.hr_comments}
                    // defaultValue={mode.travel[0].hr_comments}
                    value={updateData.comments}
                    onChange={e => handleFormUpdateChange('comments', e.target.value)}
                    multiline
                    maxRows={4}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <i className='ri-message-3-line' />
                        </InputAdornment>
                      )
                    }}
                    className='mt-3 mb-5'
                  />
                  <Grid item xs={12} className='flex justify-end align-middle'>
                    <Button variant='contained' type='submit'>
                      {' '}
                      Submit{' '}
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}
          </Grid>

          <div style={{ color: 'green', textAlign: 'center' }}>{Success}</div>
        </form>
      </CardContent>

      {/* </Card > */}
    </>
  )
}

export default ViewltaReimbursement
