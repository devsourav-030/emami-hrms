'use client'

// React Imports
import { useState, useEffect } from 'react';
import { ToWords } from 'to-words';

// MUI Imports
import Link from 'next/link'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dynamic from 'next/dynamic';
import StepperComponent from '@components/stepper/stepper';
import { useRouter } from 'next/navigation';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});





const AdvancaRequisitionForm = ({ mode }) => {



  const toWords = new ToWords();
  const router = useRouter();
  const steps = ['Approval Request Status', 'HR Approval', 'Account Approval'];

  // Pass validation rules as an array
  const validationRules = [1, mode.hr_approved, mode.account_approved];    // Step 2 is invalid (for example)



  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [words, setWords] = useState(mode.total_bill_amount);
  const [Success, setSuccessMessage] = useState("");
  const [formSuccess, setformSuccess] = useState("")
  const [userHrHead, setuserHrHead] = useState("")
  const [userAccountHead, setuserAccountHead] = useState("")
  const [department, setdepartment] = useState("")
  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" })

  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
    // console.log(value)
  };
  const [formData, setFormData] = useState({
    purpose: '',
    totalBillAmount: '',
  });

  // const handleFormChange = (field, value) => {
  //   setFormData({ ...formData, [field]: value });
  // };


  useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)
    setuserHrHead(token.userHrHead)
    setuserAccountHead(token.userAccountHead)
    setdepartment(token.userDepartment)


  }, [])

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
    const modeid = mode.id
    e.preventDefault();
    try {
      const response = await axios.post("/api/self-service/advance-requisition/save-advance-requisition-hr", {
        modeid,
        updateData,

      });

      setformSuccess(response.data.message);
      router.push(`/self-service/advance-requisition/hr`)
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }
  }


  return (
    <>
      {/* <Box sx={{ width: '100%' }} className="my-5 ">
          <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Advance Requisition - Approval Status</Typography>
          <Box className='mt-6'>
            <StepperComponent
              steps={steps}
              initialActiveStep={0}
              validationRules={validationRules} // Pass rules as a prop
              failedSteps={[0]}
            />
          </Box>
        </Box> */}
      <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle'>
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>
          Advance Requisition
        </Typography>
      </Box>
      <Divider variant='middle' className='mb-2' />
      <Box>
        <form onSubmit={handleSubmit} className='px-6'>
          <Grid container spacing={5}>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
              <TextField
                fullWidth
                placeholder='Name'
                value={mode.name}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
              <TextField
                fullWidth
                placeholder='Department'
                value={mode.department}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-briefcase-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
              <TextField
                fullWidth
                placeholder='Enter Designation'
                value={mode.designation}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-briefcase-line' />
                    </InputAdornment>
                  )
                }}
                //onChange={e => handleFormChange('designation', e.target.value)}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Empcode</FormLabel>
              <TextField
                fullWidth
                placeholder='Empcode'
                value={mode.employe_id}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
              <TextField
                fullWidth
                placeholder='SAP ID'
                value={mode.employe_id}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-briefcase-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3'
              />
            </Grid>
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>
                Purpose of applying for Advance
              </FormLabel>
              <Box className='mt-3'>
                <TinyMceEditor
                  value={mode.purpose} // Editor content
                  // initialValue={formData.purpose}
                  init={{
                    menubar: false,
                    plugins: [
                      'advlist',
                      'anchor',
                      'autolink',
                      'link',
                      'lists',
                      'searchreplace',
                      'table',
                      'wordcount',
                      'code',
                      'directionality'
                    ],
                    toolbar:
                      'undo redo | blocks | ' +
                      'bold italic underline forecolor | alignleft aligncenter ' +
                      'alignright alignjustify | bullist numlist outdent indent | ' +
                      'code directionality media table preview image emoticons',
                    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                  }}
                  // onEditorChange={content => handleFormChange('purpose', content)}
                  required
                />
              </Box>
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount</FormLabel>
              <TextField
                fullWidth
                required
                placeholder='Total Amount'
                value={mode.total_bill_amount}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3'
              />
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount(In Rupees)</FormLabel>
              <TextField
                fullWidth
                placeholder='Rupees'
                value={toWords.convert(Number(words))}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  )
                }}
                className='mt-3 mb-5'
              />
            </Grid>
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
                  placeholder={mode.hr_comments}
                  value={mode.hr_comments}
                  onChange={e => handleFormChange('comments', e.target.value)}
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
              </Grid>
            </>
          )}{' '}
          {!isReadOnly && (
            <>
              <Grid item md={12} sm={12} xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                <Autocomplete
                  options={approvalStatus.filter(option => option.label !== 'Pending')}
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
              </Grid>
              <Grid item md={12} sm={12} xs={12}>
                <Box className='flex justify-end align-middle'>
                  <Button variant='contained' className='mt-3' type='submit'>
                    {' '}
                    Submit{' '}
                  </Button>
                </Box>
              </Grid>
            </>
          )}
          <div style={{ color: 'green', textAlign: 'center' }}>{formSuccess}</div>
          <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        </form>
      </Box>
    </>
  )
}

export default AdvancaRequisitionForm
