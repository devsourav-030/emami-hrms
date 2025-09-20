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
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete } from '@mui/material';
import Divider from '@mui/material/Divider'
import Link from 'next/link'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { styled } from '@mui/material/styles';
import { comment } from 'postcss';



const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});



const EditHrMedicalReimbursement = ({ modedata, data }) => {


  const [mode, setmode] = useState(data.filter((e) => e.mid === modedata))

  // console.log(mode)
  const filePath = `/upload/medicalfile/${mode[0].madical_file}`;
  const router = useRouter();

  const toWords = new ToWords();

  const approvalYear = [
    {
      label: (new Date().getFullYear() - 1).toString()
    },
    {
      label: (new Date().getFullYear()).toString()
    }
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

  const defaultStatusValue = mode[0].account_approved;
  //  console.log(defaultStatusValue);
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue);



  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [Succes, setSuccessMessage] = useState("");
  const [userHrHead, setuserHrHead] = useState("")
  const [userAccountHead, setuserAccountHead] = useState("")
  const [words, setWords] = useState(mode[0].total_bill_amount);
  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" })

  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
  };

  const initialData = {
    approvalYear: '',
    totalBillAmount: '',
    medical: '',
    approvalStatus: '',
    comments: '',
  };

  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)
    setuserHrHead(token.userHrHead)
    setuserAccountHead(token.userAccountHead)


  }, [])

  const mapRequisitionStatus = (status) => {

    const statusMap = {
      0: 'Pending',
      1: 'Approved',
      2: 'Rejected'
    };
    return statusMap[status]

  }


  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    const modeid = mode[0].mid
    e.preventDefault();
    try {
      const response = await axios.post("/api/self-service/medical-reimbursement/save-mr-hr-requisitions-acco-aprove", {
        updateData,
        modeid,

      });
      window.location.reload()
      setSuccessMessage(response.data.message);
      router.push(`/self-service/medical-reimbursement/accounts`)
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }
  };

  const isReadOnly = selectedStatus?.id === 1;
  return (
    <>
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Mediclaim Reimbursement - Accounts Approval</Typography>

      </Box>
      <Divider variant="middle" className='mb-5' />
      <Box>
        <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
        <div style={{ color: "green", textAlign: "center" }}>{Succes}</div>
        <form onSubmit={handleSubmit} className='px-6'>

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
                value={mode[0].approva_year}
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
                value={mode[0].name}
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
                value={mode[0].designation}

                className='mt-3'

              />

            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                type='Number'
                fullWidth
                placeholder='Enter Bill Amount'
                value={mode[0].total_bill_amount}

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
              {/* <Typography className='font-bold mb-3'> application/pdf</Typography> */}
              {mode.madical_file ?
                <>
                  <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600, marginBottom: 3 }} >{mode[0].madical_file}</Typography>
                  <a href={filePath} download={true}>  <Button

                    component="label"
                    role={undefined}
                    variant="contained"
                    required
                    tabIndex={-1}
                    startIcon={<i className='ri-upload-cloud-2-line' />}
                  >
                    Download files

                  </Button></a>
                </>
                : ""}
            </Grid>
            <Grid item md={12} sm={12} xs={12}>
              <Divider variant textAlign="center" className='font-medium text-lg'> HR Approval</Divider>
            </Grid>

            <Grid item md={12} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
              <TextField
                fullWidth
                placeholder='Rupees'
                value={mapRequisitionStatus(mode[0].hr_approved)}

                InputProps={{
                  readOnly: true
                }} className='mt-3 mb-5' />
            </Grid>
            <Grid item md={12} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
              <TextField
                fullWidth
                placeholder=' '
                value={mode[0].hr_comments}
                onChange={(e => handleFormChange("comments", e.target.value))}
                multiline
                maxRows={4}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-message-3-line' />
                    </InputAdornment>
                  ),

                  readOnly: true

                }} className='mt-3 mb-5' />
            </Grid>
            <Grid item md={12} sm={12} xs={12}>
              <Divider variant textAlign="center" className='font-medium text-lg'>Account Approval</Divider>
            </Grid>
            {isReadOnly && (
              <>
                <Grid item md={12} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>
                  <TextField
                    fullWidth
                    placeholder='Status'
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
                    value={mode[0].account_comments}
                    multiline
                    maxRows={4}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <i className='ri-message-3-line' />
                        </InputAdornment>
                      ),

                      readOnly: true

                    }} className='mt-3 mb-5' />

                </Grid>
                <Grid item md={12} sm={12} xs={12}>

                </Grid>

              </>)
            } {!isReadOnly && (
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
                    placeholder={mode[0].account_comments}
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
                </Grid>
                <Grid item md={12} sm={12} xs={12}>
                  <Box className='flex justify-end align-middle'>
                    <Button variant='contained' className='mt-3' type='submit' hidden={mode[0].hr_approved == 1 ? true : false}> Submit </Button>
                  </Box>
                </Grid>

              </>
            )}


          </Grid>
        </form>
      </Box>
    </>
  )
}

export default EditHrMedicalReimbursement
