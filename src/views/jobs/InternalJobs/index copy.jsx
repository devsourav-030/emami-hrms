'use client'

// React Imports
import { useState, useEffect } from 'react'

// Next Imports
import Link from 'next/link'

import axios from 'axios';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel } from '@mui/material'
import Divider from '@mui/material/Divider'
import { styled } from '@mui/material/styles';

import IconButton from '@mui/material/IconButton'

import FileUploadButton from '@/components/file-upload-button/FileUploadButton'

import Loader from '@/components/loder'

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // Ensures a 6-digit number
}

function calculateServiceLength(joinDate) {
  // Parse the joining date into a Date object
  const joinDateObj = new Date(joinDate);

  // Validate the input date
  if (isNaN(joinDateObj)) {
    return "Invalid joining date";
  }

  // Get today's date
  const today = new Date();

  // Calculate the difference in years, months, and days
  let years = today.getFullYear() - joinDateObj.getFullYear();
  let months = today.getMonth() - joinDateObj.getMonth();
  let days = today.getDate() - joinDateObj.getDate();

  // Adjust for negative values in months and days
  if (months < 0 || (months === 0 && days < 0)) {
    years--;
    months += 12;
  }

  if (days < 0) {
    const prevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 0);

    days += prevMonth.getDate();
    months--;
  }

  return `${years} years, ${months} months, ${days} days`;
}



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

const RecruitmentOpeningsForm = ({ mode }) => {
  const [jobid, setJobid] = useState(0)

  const initDatas = {
    isinternal: '1',
    empid: '',
    otp: '',
    firstName: '',
    lastName: '',
    emailAddress: '',
    phoneNo: '',
    designation: '',
    totalExperiance: '',
    skillSet: '',
    uploadedCvFile: '',
  };

  const [formData, setFormData] = useState(initDatas);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errormessage, setErrorMessage] = useState('');
  const [successmessage, setSuccessMessage] = useState('');
  const [formErrormessage, setFromErrorMessage] = useState('');
  const [formSuccessmessage, setFormSuccessMessage] = useState('');
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [otpSuccessMessage, setOtpSuccessMessage] = useState('');
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  useEffect(() => {
    setJobid(mode.id);
  }, [mode.id]);


  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;

    setErrorMessage('');
    setSuccessMessage('');

    if (files && files.length !== 0) {
      const selectedFile = files[0];

      if (selectedFile.type !== 'application/pdf') {
        setErrorMessage('Only PDF files are allowed');
        setSuccessMessage('');

        return;
      }

      const fileSizeInMB = selectedFile.size / (1024 * 1024);

      if (fileSizeInMB > 1) {
        setErrorMessage('File size exceeds 1 MB');

        return;
      }

      const ResumeFormData = new FormData();

      ResumeFormData.append('resume', selectedFile);

      try {
        setLoading(true);


        // Send file to the API
        const response = await axios.post('/api/cv-upload', ResumeFormData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.status === 200) {
          handleFormChange('uploadedCvFile', response.data.fileName);
          setSuccessMessage(response.data.message);
        } else {
          setErrorMessage('File upload failed');
        }
      } catch (error) {
        console.error(error);
        setErrorMessage('Unable to upload file');
      } finally {
        setLoading(false); // Set loading to false after data fetch
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.emailAddress) {
      newErrors.emailAddress = 'Email is required';
    } else if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Please enter a valid email';
    }

    if (!formData.phoneNo) {
      newErrors.phoneNo = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNo)) {
      newErrors.phoneNo = 'Please enter a 10-digit phone number';
    }

    if (!formData.skillSet.trim()) {
      newErrors.skillSet = 'SkillSet is required';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const validateEmpIDForm = () => {
    const newErrors = {};

    if (!formData.empid.trim()) {
      newErrors.empid = 'Employement ID is required';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const validateOTPForm = () => {
    const newErrors = {};

    if (!formData.otp) {
      newErrors.otp = 'OTP is required';
    } else if (!/^\d{6}$/.test(formData.otp)) {
      newErrors.otp = 'Please enter a 6-digit OTP';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handelEmpCheck = async (e) => {
    e.preventDefault();

    if (!validateEmpIDForm()) return;

    try {
      setLoading(true);

      // Send file to the API
      const tokenData = localStorage.getItem('tokenData')
      const parsedData = JSON.parse(tokenData)
      const response = await axios.post('/api/check-employee', formData);

      if (response.status === 200) {
        // handleFormChange('uploadedCvFile', response.data.fileName);
        const empData = response.data.data;

        if (empData.length > 0) {
          let applyOtp = generateOtp();

          parsedData.applyOtp = applyOtp;
          localStorage.setItem('tokenData', JSON.stringify(parsedData))

          setFormData({
            empid: empData[0].emp_sap_id || '',
            firstName: empData[0].firstname || '',
            lastName: empData[0].lastname || '',
            emailAddress: empData[0].email || '',
            phoneNo: empData[0].mobile || '',
            designation: empData[0].job_title || '',
            totalExperiance: calculateServiceLength(empData[0].joining_date) || '',

          });
          setOtpSuccessMessage(`An OTP has been sent to your official email Id. OTP is: ${applyOtp}`)

          // display OTP form section
        } else {
          setErrorMessage('Invalid Employement ID');
        }

      } else {
        setErrorMessage('Invalid Employement ID');
      }
    } catch (error) {

    } finally {
      setLoading(false); // Set loading to false after data fetch
    }

  };

  const handelVerifyOtp = (e) => {
    e.preventDefault();
    if (!validateOTPForm()) return;

    try {
      setLoading(true);

      // Send file to the API
      const tokenData = localStorage.getItem('tokenData')
      const parsedData = JSON.parse(tokenData)
      let oldOTP = parsedData.applyOtp;

      if (oldOTP.length > 0 && oldOTP === formData.otp) {
        parsedData.applyOtp = "";
        localStorage.setItem('tokenData', JSON.stringify(parsedData))

        // display final form section
        console.log("YES");

      } else {
        formErrormessage('Invalid OTP');
        console.log("NO");
      }


    } catch (error) {

    } finally {
      setLoading(false); // Set loading to false after data fetch
    }


  };

  const handelResendOtp = (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const tokenData = localStorage.getItem('tokenData')
      const parsedData = JSON.parse(tokenData)
      let applyOtp = generateOtp();

      parsedData.applyOtp = applyOtp;
      localStorage.setItem('tokenData', JSON.stringify(parsedData))

      setOtpSuccessMessage(`An OTP has been sent to your official email Id. OTP is: ${applyOtp}`)

    } catch (error) {

    } finally {
      setLoading(false); // Set loading to false after data fetch
    }

  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const updatedFormData = { ...formData, reqid: jobid,isinternal:1 };


    setErrorMessage('')
    setSuccessMessage('')
    setFromErrorMessage('')
    setFormSuccessMessage('')

    if (!updatedFormData.uploadedCvFile) {
      setErrorMessage('CV Not Uploded');

      return;
    }

    try {
      const response = await axios.post('/api/jobs/save-job-apply', updatedFormData);

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message);
        setFormData(initDatas);  // Reset form to initial values
        setErrors({});
        setErrorMessage('');
        setSuccessMessage('');
      } else {
        setFromErrorMessage(response.data.error);
      }


      // router.push('/job');

    } catch (error) {
      console.log(error);
      setFromErrorMessage('Unable to save data');
    } finally {
      setLoading(false); // Set loading to false after data fetch
    }
  };

  if (loading) {
    return <Loader /> // You can customize this loading indicator
  }


  return (
    <Box className='flex flex-wrap justify-center align-middle h-full pt-10'>
      <Card sx={{ width: '100%', maxWidth: 767 }}>
        <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle mt-3 '>
          <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-2'>Job Application</Typography>
          <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
          <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>

        </Box>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={5} className='p-4'>
              <Grid item xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Enter Your Employement Id</FormLabel>
                <TextField
                  fullWidth
                  label='Employement Id'
                  placeholder='Employement Id'
                  onChange={e => handleFormChange('empid', e.target.value)}
                  error={!!errors.empid} // Highlight input if error exists
                  helperText={errors.empid} // Display error message below input
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-user-3-line' />
                      </InputAdornment>
                    )
                  }}
                  className='mt-4'
                />
                <Box className='flex justify-end'>
                  <Button variant='contained' className='mt-4' onClick={handelEmpCheck}>
                    Next
                  </Button>
                </Box>
              </Grid>
            </Grid>

            <Grid container spacing={5} className='p-4'>
              <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{otpSuccessMessage}</Typography>
              <Grid item xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Enter OTP</FormLabel>
                <TextField
                  fullWidth
                  label='OTP'
                  placeholder='*******'
                  id='form-layout-basic-password'
                  type={isPasswordShown ? 'text' : 'password'}
                  onChange={e => handleFormChange('otp', e.target.value)}
                  required
                  autoComplete="off"

                  //helperText='An OTP has been sent to your official email Id'
                  error={!!errors.otp} // Highlight input if error exists
                  helperText={errors.otp} // Display error message below input
                  InputProps={{
                    required: true,

                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          size='small'
                          edge='end'
                          onClick={handleClickShowPassword}
                          onMouseDown={e => e.preventDefault()}
                          aria-label='toggle password visibility'
                        >
                          <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  className='mt-4'
                />
                {/* <Typography component='body2'>An OTP has been sent to your official email Id</Typography> */}
                <Box className='flex justify-end'>
                  <Button variant='contained' className='mt-4 mr-4' onClick={handelVerifyOtp}>
                    Verfy OTP
                  </Button>
                  <Button variant='contained' color='secondary' className='mt-4' onClick={handelResendOtp}>
                    Resend OTP
                  </Button>
                </Box>
              </Grid>
            </Grid>

            <Grid container spacing={5} className='p-4'>
              {/* <Grid items xs={12}>
              <Typography variant='h5' className='capitalize font-semibold text-base ml-5'>
                General Details
              </Typography>
            </Grid> */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='First Name'
                  placeholder='Enter Your First Name'
                  value={formData.firstName}

                  onChange={e => handleFormChange('firstName', e.target.value)}
                  error={!!errors.firstName} // Highlight input if error exists
                  helperText={errors.firstName} // Display error message below input
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-user-3-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Last Name'
                  placeholder='Enter Your Last Name'

                  value={formData.lastName}
                  onChange={e => handleFormChange('lastName', e.target.value)}
                  error={!!errors.lastName} // Highlight input if error exists
                  helperText={errors.lastName} // Display error message below input
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-user-3-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type='email'
                  label='Email'
                  placeholder='Enter Your Email'

                  value={formData.emailAddress}
                  onChange={e => handleFormChange('emailAddress', e.target.value)}
                  error={!!errors.emailAddress} // Highlight input if error exists
                  helperText={errors.emailAddress} // Display error message below input
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-mail-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Phone No.'
                  placeholder='Enter Your Mobile'

                  value={formData.phoneNo}
                  onChange={e => handleFormChange('phoneNo', e.target.value)}
                  error={!!errors.phoneNo} // Highlight input if error exists
                  helperText={errors.phoneNo} // Display error message below input
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-phone-fill' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Designation'
                  placeholder='Designation'
                  value={formData.designation}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-briefcase-4-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Working Years In The Company'
                  placeholder='Working Years In The Company'
                  value={formData.totalExperiance}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-briefcase-4-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  rows={4}
                  multiline
                  label='Skillset'
                  placeholder='Describe Your Skillset'
                  required
                  value={formData.skillSet}
                  onChange={e => handleFormChange('skillSet', e.target.value)}
                  error={!!errors.skillSet} // Highlight input if error exists
                  helperText={errors.skillSet} // Display error message below input
                  sx={{ '& .MuiOutlinedInput-root': { alignItems: 'baseline' } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-message-2-line' />
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  component="label"
                  role={undefined}
                  variant="contained"
                  required
                  tabIndex={-1}
                  startIcon={<i className='ri-upload-cloud-2-line' />}
                >
                  Upload files
                  <VisuallyHiddenInput
                    type="file"
                    onChange={handleFileChange}
                    multiple
                  />
                </Button>
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{errormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{successmessage}</Typography>
              </Grid>
            </Grid>

            <Box className='flex justify-end'>
              <Button variant='contained' className='mt-4' type='submit'>
                Submit Application
              </Button>
              <Button variant='outlined' type='submit' className='mt-4 ms-4'>
                Back
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  )
}

export default RecruitmentOpeningsForm
