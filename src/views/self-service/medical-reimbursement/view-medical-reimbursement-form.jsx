'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import Link from 'next/link'

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';
import dayjs from 'dayjs';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { Tab, Tabs, TextField, FormLabel, Autocomplete } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';

import { styled } from '@mui/material/styles';

import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';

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

const ViewMedicalReimbursement = ({ applicationDeteils, medicalFiles, approvalHistory }) => {

  const approvalYear = [
    {
      label: (new Date().getFullYear() - 1).toString()
    },
    {
      label: (new Date().getFullYear()).toString()
    }
  ]

  const selectedYear = applicationDeteils.length > 0
    ? approvalYear.find(year => year.label === applicationDeteils[0].approva_year.toString())
    : null;

  const toWords = new ToWords();
  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [words, setWords] = useState(applicationDeteils[0].total_bill_amount);
  const [errormessageform, setErrorMessageForm] = useState('');
  const [successForm, setformSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [currentTab, setCurrentTab] = React.useState(0);
  const token = JSON.parse(localStorage.getItem('tokenData'));

  const handleChangeTab = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const [successMessage, setSuccessMessage] = useState("");

  const initialData = {
    approvalYear: applicationDeteils[0].approva_year,
    totalBillAmount: applicationDeteils[0].total_bill_amount,
    mid: applicationDeteils[0].mid,
    patient_relation: applicationDeteils[0].relation_name,
    patient_name: applicationDeteils[0].family_member_name,
    medical: '',
    userBusinessUnitId: token.userBusinessUnitId,
    module_id: 15,
    user_objection_comment: applicationDeteils[0].user_objection_comment,
  };

  const [formData, setFormData] = useState(initialData);
  const filePath = `/upload/medicalfile/`

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("/api/self-service/medical-reimbursement/update-review", formData);

      console.log(response.data.status);

      if (response.data.status === 200) {
        setLoading(false);

        setformSuccess(response.data.message);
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
  };

  const handleRemoveFile = async (fileName) => {
    try {
      const response = await axios.post('/api/self-service/medical-reimbursement/remove-file', { fileName: fileName });

      if (response.status === 200) {
        setUploadedFiles(prevFiles => prevFiles.filter(file => file !== fileName));
        setFormData(prevData => ({
          ...prevData,
          medical: prevData.medical.filter(file => file !== fileName)
        }));
      } else {
        console.error("Error removing file:", response.data.message);
      }
    } catch (error) {
      console.error("Failed to delete file:", error);
    }
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;

    setErrorMessageForm('');
    setSuccessMessage('');

    if (files && files.length !== 0) {
      const selectedFile = files[0];
      const fileSizeInMB = selectedFile.size / (1024 * 1024);

      if (fileSizeInMB > 2) {
        setErrorMessageForm('File size exceeds 2 MB');

        return;
      }

      const Madicalformdata = new FormData();

      Madicalformdata.append('medical', selectedFile);

      try {
        // Send file to the API
        setLoading(false);
        setErrorMessageForm("");

        const response = await axios.post('/api/self-service/medical-reimbursement/upload-file', Madicalformdata, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.status === 200) {
          setUploadedFiles(prevFiles => [...prevFiles, response.data.fileName])
          setFormData(prevData => ({ ...prevData, medical: [...prevData.medical, response.data.fileName] }))

          // setSuccessMessage('File uploaded successfully')
          setLoading(false);
        } else {
          setErrorMessageForm(response.data.error);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        console.error(error);
        setErrorMessageForm('Unable to upload file');
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading) {
    return <Loader />;
  }



  return (
    <>
      <Box sx={{ width: '100%' }} className='my-2 '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
          Mediclaim Reimbursement - Approval Status
        </Typography>
        <Box className='mt-6'>
          <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
        </Box>
      </Box>
      <Divider variant='middle' className='my-8' />
      <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-4'>
          Mediclaim Reimbursement
        </Typography>
      </Box>

      <Box>
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <div style={{ color: 'green', textAlign: 'center' }}>{successForm}</div>
        <form onSubmit={handleSubmit} className='px-6'>

          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12}>
              <Typography component={'p'}>Dear Sir,<br />
                Please reimburse the following expenses incurred by me towards purchasing medicines for myself & my dependants during the year
              </Typography>

            </Grid>
            <Grid item md={2} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Year</FormLabel>
              <Autocomplete
                options={approvalYear}
                getOptionLabel={(option) => option.label}
                value={selectedYear}
                onChange={(event, newValue) => handleFormChange('approvalYear', newValue ? newValue.label : '')}
                renderInput={(params) => <TextField {...params} label="Year" required autoComplete='off' />}
                className='mt-2'
              />
            </Grid>


            <Grid item md={5} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Your Name</FormLabel>
              <TextField
                fullWidth
                value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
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
                required
                autoComplete='off'
              />
            </Grid>

            <Grid item md={5} sm={12} xs={12} >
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
                value={applicationDeteils[0].job_title}
                onChange={e => handleFormChange('designation', e.target.value)}
                className='mt-3'
                required
                autoComplete='off'
              />

            </Grid>
            {/*Relation with Patient*/}
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                Relation with Patient
              </FormLabel>

              <TextField
                sx={{ marginTop: 3 }}
                placeholder='Patient Name'
                type='text'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-line' />
                    </InputAdornment>
                  )
                  , readOnly: true
                }}
                InputLabelProps={{ shrink: true }}
                fullWidth

                value={formData.patient_relation == null ? "Self" : formData.patient_relation}

                //onChange={e => handleFormChange('family_name', e.target.value)}
                //helperText={errors.family_name}

                required

              />
            </Grid>

            {/* Patient Name */}
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                Patient Name
              </FormLabel>
              <TextField
                sx={{ marginTop: 3 }}
                placeholder='Patient Name'
                name='family_name'
                type='text'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-line' />
                    </InputAdornment>
                  ), readOnly: true

                }}
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={formData.patient_name == null ? `${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}` : formData.patient_name}

                //onChange={e => handleFormChange('family_name', e.target.value)}
                //helperText={errors.family_name}
                required

              />

            </Grid>

            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                type='text'
                fullWidth
                placeholder='Enter Bill Amount'
                value={applicationDeteils[0].total_bill_amount}
                onChange={(e => {
                  if (!isNaN(e.target.value) && Number(e.target.value) >= 0) {
                    setWords(toWords.convert(Number(e.target.value)));
                    handleFormChange("total_bill_amount", e.target.value > 0 ? e.target.value : "")
                  }
                })}
                min={0}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ),
                  readOnly: true
                }} className='mt-3'
                required
                autoComplete='off'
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
                }} className='mt-3 mb-5'
                required
              />

            </Grid>
            {applicationDeteils[0]?.status == "5" && (
              <Grid item xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Requester comment against review</FormLabel>
                <Box className='mt-2'>
                  <TextField
                    fullWidth
                    placeholder='Comment'
                    value={formData.user_objection_comment}
                    multiline={true}
                    InputProps={{


                    }}
                    onChange={(e) => {
                      handleFormChange('user_objection_comment', e.target.value);
                    }}
                    rows={4}
                    className='mt-3'
                    autoComplete='off'
                  />
                </Box>
              </Grid>
            )}

            {medicalFiles.length > 0 && (
              <Grid item xs={12}>
                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                  Previously Uploaded Files
                </Typography>

                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                  {medicalFiles.map((file, index) => (
                    <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                      <a href={`${filePath}${file.upload_file_name}`} download>
                        <Button
                          component="label"
                          role={undefined}
                          variant="contained"
                          required
                          tabIndex={-1}
                          startIcon={<i className="ri-file-download-line" />}
                        >
                          {file.upload_file_name} {/* Show file name on button */}
                        </Button>
                      </a>
                    </li>
                  ))}
                </ul>
              </Grid>
            )}



            {applicationDeteils[0]?.status == "5" && (
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>Upload Supporting Documents</Typography>
                <Box><a href={`/documents/${token.userMediclameChecklist}`} download={`MediclameChecklist.pdf`}>
                  <Button
                    component="label"
                    role={undefined}

                    //variant="contained"
                    required
                    tabIndex={-1}
                    endIcon={<i className="ri-question-fill" />}
                    className='pl-0 mb-2'
                  >
                    Get Mediclame Checklist
                  </Button>
                </a></Box>
                <Button component='label' variant='contained'>
                  Upload files
                  <VisuallyHiddenInput type='file' onChange={handleFileChange} multiple accept='application/pdf,image/png,image/jpg,image/jpeg' />
                </Button>

                <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file (Max 1MB)</div>
                {uploadedFiles.map((file, index) => (
                  <Typography key={index} sx={{ color: 'green', mt: 2, display: 'flex', alignItems: 'center' }}>
                    {file}
                    <i className='ri-close-circle-fill text-red-600 ml-2 cursor-pointer' style={{ fontSize: '18px' }} onClick={() => handleRemoveFile(file)} />
                  </Typography>
                ))}
                <Typography sx={{ color: 'red', mt: 2 }}>{errormessage}</Typography>
                <Typography sx={{ color: 'green', mt: 2 }}>{successMessage}</Typography>
              </Grid>
            )}
          </Grid>
          {applicationDeteils[0]?.status == "5" && (
            <Box className='flex justify-end align-middle'>
              <Button variant='contained' className='mt-3' type='submit'> Submit </Button>
            </Box>
          )}

          <Grid item md={12} sm={12} xs={12} >
            <PermissionTab approvalHistory={approvalHistory} />

          </Grid>
        </form>
      </Box>
    </>
  )
}

export default ViewMedicalReimbursement
