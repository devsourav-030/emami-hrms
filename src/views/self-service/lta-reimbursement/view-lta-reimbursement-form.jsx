'use client'

// MUI Imports
import React, { useState, useEffect } from 'react'

import { useRouter } from 'next/navigation'

import Link from 'next/link'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { Tab, Tabs, TextField, FormLabel, Checkbox, FormGroup, FormControlLabel } from '@mui/material'
import Divider from '@mui/material/Divider'
import { ToWords } from 'to-words'
import axios from 'axios'
import { styled } from '@mui/material/styles';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'

import { DatePicker } from '@mui/x-date-pickers/DatePicker'

import dayjs from 'dayjs'

import Loader from '@/components/loder';

import StepperComponent from '@/components/stepper/newStepper'

import PermissionTab from '@/components/tab/permissionTab';
import DynamicDatePicker from '@/components/date-picker/datePicker'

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

const createFY = (fromDate) => {
  if (!fromDate) return ""; // Return empty if no date is provided

  const parsedDate = dayjs(fromDate, "DD/MM/YYYY"); // Parse the travel_from
  const year = parsedDate.year();
  const month = parsedDate.month() + 1; // dayjs months are 0-indexed, so add 1

  let startYear, endYear;

  // Financial year starts in April
  if (month >= 4) {
    startYear = year;
    endYear = year + 1;
  } else {
    startYear = year - 1;
    endYear = year;
  }

  return `${startYear}-${endYear}`;
};

const ViewltaReimbursement = ({ applicationDeteils, approvalHistory, LtaFiles, myselectedFamilies, Families }) => {
  const filePath = `/upload/ltafile/`
  const token = JSON.parse(localStorage.getItem('tokenData'));
  const router = useRouter()
  const toWords = new ToWords()

  const initialData = {
    employee_id: applicationDeteils[0].employee_id,
    place_name: applicationDeteils[0].place_name,
    visitor_number: applicationDeteils[0].visitor_number,
    train_fare: applicationDeteils[0].train_fare,
    holiday_from: dayjs(applicationDeteils[0].holiday_from).format("DD-MM-YYYY"),
    holiday_upto: dayjs(applicationDeteils[0].holiday_upto).format("DD-MM-YYYY"),
    travel_from: applicationDeteils[0].travel_from,
    travel_upto: applicationDeteils[0].travel_upto,
    journy_date: dayjs(applicationDeteils[0].journy_date).format("DD-MM-YYYY"),
    total_bill_amount: applicationDeteils[0].amount,
    mobile_number: applicationDeteils[0].mobile,
    ltaid: applicationDeteils[0].ltaid,
    medical: '',
    family: myselectedFamilies,
    is_return: applicationDeteils[0].is_return,
    return_place_name: applicationDeteils[0].return_place_name,
    return_journy_date: dayjs(applicationDeteils[0].return_journy_date).format("DD-MM-YYYY"),
    user_objection_comment: applicationDeteils[0].user_objection_comment,
  };

  const [formData, setFormData] = useState(initialData)
  const [errormessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false);
  const [errormessageform, setErrorMessageForm] = useState('');
  const [isReturn, setIsReturn] = useState(false);
  const [selectedFamilies, setSelectedFamilies] = useState(myselectedFamilies);

  useEffect(() => {
    if (formData.is_return == 1) {
      setIsReturn(true);
    }
  }, [])

  const handleisReturnChange = (event) => {
    setIsReturn(event.target.checked);

    if (event.target.checked === true) {
      handleFormChange('is_return', 1);
    } else {
      handleFormChange('is_return', 0);
    }

  };

  const handleFamilyChange = (id, checked) => {
    let newSelected = [...selectedFamilies];

    if (checked) {
      // If checked and not already selected, add id
      if (!newSelected.includes(id)) {
        newSelected.push(id);
      }
    } else {
      // If unchecked, remove id
      newSelected = newSelected.filter(item => item !== id);
    }

    setSelectedFamilies(newSelected);

    // Update formData.family and visitor_number accordingly:
    setFormData(prevData => ({
      ...prevData,
      family: newSelected,
      visitor_number: newSelected.length,
    }));
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;

    setErrorMessageForm('');
    setSuccessMessage('');

    if (files && files.length !== 0) {
      const selectedFile = files[0];
      const fileSizeInMB = selectedFile.size / (1024 * 1024);

      if (fileSizeInMB > 1) {
        setErrorMessageForm('File size exceeds 1 MB');

        return;
      }

      const Madicalformdata = new FormData();

      Madicalformdata.append('medical', selectedFile);

      try {
        // Send file to the API
        setLoading(true);
        setErrorMessageForm("");

        const response = await axios.post('/api/self-service/lta-reimbursement/upload-file', Madicalformdata, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.status === 200) {
          setUploadedFiles(prevFiles => [...prevFiles, response.data.fileName])
          setFormData(prevData => ({ ...prevData, medical: [...prevData.medical, response.data.fileName] }));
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

  const handleRemoveFile = async (fileName) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/self-service/lta-reimbursement/remove-file', { fileName: fileName });

      if (response.status === 200) {
        setUploadedFiles(prevFiles => prevFiles.filter(file => file !== fileName));
        setFormData(prevData => ({
          ...prevData,
          medical: prevData.medical.filter(file => file !== fileName)
        }));
        setLoading(false);
      } else {
        console.error("Error removing file:", response.data.message);
        setLoading(false);
      }
    } catch (error) {
      console.error("Failed to delete file:", error);
      setLoading(false);
    }
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
    setErrors({ ...errors, [field]: '' })
  }

  const validateForm = () => {
    const newErrors = {}

    // Validate common fields
    if (!formData.place_name && !formData.place_name.trim()) {
      newErrors.place_name = 'place name is required.'
    }

    if (!formData.visitor_number && !formData.visitor_number.trim()) {
      newErrors.visitor_number = 'visitor number is required.'
    }

    if (!formData.train_fare && !formData.train_fare.trim()) {
      newErrors.train_fare = 'train fare is required.'
    }

    if (!formData.holiday_from && !formData.holiday_from.trim()) {
      newErrors.holiday_from = 'Holiday from date is required.'
    }

    if (!formData.holiday_upto && !formData.holiday_upto.trim()) {
      newErrors.holiday_upto = 'Holiday to date is required.'
    }

    if (!formData.travel_from && !formData.travel_from.trim()) {
      newErrors.travel_from = 'Travel From is required.'
    }

    if (!formData.travel_upto && !formData.travel_upto.trim()) {
      newErrors.travel_upto = 'Travel to is required.'
    }

    if (!formData.journy_date && !formData.journy_date.trim()) {
      newErrors.journy_date = 'journy date is required.'
    }

    if (!formData.mobile_number && !formData.mobile_number.trim()) {
      newErrors.mobile_number = 'mobile number is required.'
    } else if (!/^\d{10}$/.test(formData.mobile_number.trim())) {
      newErrors.mobile_number = "Mobile number must be exactly 10 digits.";
    }

    if (formData.is_return === 1) {
      if (!formData.return_place_name || !formData.return_place_name.trim()) {
        newErrors.return_place_name = 'Return place name is required.';
      }

      if (!formData.return_journy_date || !formData.return_journy_date.trim()) {
        newErrors.return_journy_date = 'Return journey date is required.';
      }
    }



    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const formatDate = (date) => {
    if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
      return date; // Already in correct format
    } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
    } else {
      return null; // Handle invalid dates gracefully
    }
  };

  const handleSubmit = async event => {
    const amount = formData.train_fare * formData.visitor_number

    formData.total_bill_amount = amount;
    event.preventDefault()
    if (!validateForm()) return;

    const updateformData = {
      ...formData,
      holiday_from: formatDate(formData.holiday_from),
      holiday_upto: formatDate(formData.holiday_upto),
      journy_date: formatDate(formData.journy_date),
      return_journy_date: formatDate(formData.return_journy_date),
      total_bill_amount: formData.train_fare * formData.visitor_number,
      financial_year: createFY(formData.travel_from),
      userBusinessUnitId: token.userBusinessUnitId,
      module_id: 16,


    }


    try {
      setLoading(true);
      setSuccessMessage('');
      setErrorMessage('');

      const response = await axios.post('/api/self-service/lta-reimbursement/update-review',
        updateformData,
      )

      if (response.data.status === 200) {
        setLoading(false);
        setSuccessMessage(response.data.message);

        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);

      } else {
        setLoading(false);
        setErrorMessage(response.data.message);
      }


    } catch (error) {
      console.log(error)
      setErrorMessage('Unable to save data')
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Box sx={{ width: '100%' }} className='my-5 '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
          LTA Reimbursement - Approval Status
        </Typography>
        <Box className='mt-6'>
          <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
        </Box>
      </Box>
      <Divider variant='middle' className='my-8' />
      <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle '>
        <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-4'>
          Lta Reimbursement
        </Typography>
      </Box>
      <Box>
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
        <form onSubmit={handleSubmit} className='px-6'>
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
                value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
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
                value={applicationDeteils[0].job_title}
                className='mt-3'
              />
            </Grid>
            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Leave From</FormLabel>
              <Box className='mt-3'>
                <DynamicDatePicker defaultValue={formData.holiday_from} name='holiday_from' label='From' inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                  onChange={e => handleFormChange('holiday_from', e.target.value)}
                  error={!!errors.holiday_from}
                  helperText={errors.holiday_from}
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Leave Upto</FormLabel>
              <Box className='mt-3'>
                <DynamicDatePicker
                  defaultValue={formData.holiday_upto}
                  name='holiday_upto'
                  label='From Date'
                  inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                  onChange={e => handleFormChange('holiday_upto', e.target.value)}
                  error={!!errors.holiday_upto}
                  helperText={errors.holiday_upto}
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Travel From</FormLabel>
              <Box className='mt-3'>
                <TextField
                  fullWidth
                  placeholder='Travel From'
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-road-map-line' />
                      </InputAdornment>
                    ),
                    readOnly: applicationDeteils[0]?.status != 5
                  }}
                  className='mt-3'
                  onChange={e => handleFormChange('travel_from', e.target.value)}
                  value={formData.travel_from}
                  error={!!errors.travel_from}
                  helperText={errors.travel_from}
                />

              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Travel To</FormLabel>
              <Box className='mt-3'>
                <TextField
                  fullWidth
                  placeholder='Travel From'
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-road-map-line' />
                      </InputAdornment>
                    ),
                    readOnly: applicationDeteils[0]?.status != 5
                  }}
                  className='mt-3'
                  onChange={e => handleFormChange('travel_upto', e.target.value)}
                  value={formData.travel_upto}
                  error={!!errors.travel_upto}
                  helperText={errors.travel_upto}
                />

              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Journey</FormLabel>


              <Box className='mt-3'>
                <DynamicDatePicker
                  name='journy_date'
                  label='Date of Journey'
                  inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                  defaultValue={formData.journy_date}
                  onChange={e => handleFormChange('journy_date', e.target.value)}
                  error={!!errors.journy_date}
                  helperText={errors.journy_date}

                />
              </Box>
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
                  ), readOnly: applicationDeteils[0]?.status != 5
                }}
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={formData.place_name}
                onChange={e => handleFormChange('place_name', e.target.value)}
                error={!!errors.place_name}
                helperText={errors.place_name}
              />
            </Grid>
            <Grid item md={12} sm={12} xs={12}>
              {/* <Checkbox onChange={handleAnonymousChange} label="Anonymous" checked={isAnonymous} />Anonymous */}
              <Checkbox
                checked={isReturn}
                onChange={handleisReturnChange}
                inputProps={{ 'aria-label': 'controlled' }}
              />Return Journey
            </Grid>
            {isReturn && (
              <>
                <Grid item md={6} sm={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Date of Journey</FormLabel>


                  <Box className='mt-3'>
                    <DynamicDatePicker
                      name='return_journy_date'
                      label='Date of Journey'
                      inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                      defaultValue={formData.return_journy_date}
                      onChange={e => handleFormChange('return_journy_date', e.target.value)}
                      error={!!errors.return_journy_date}
                      helperText={errors.return_journy_date}

                    />
                  </Box>
                </Grid>
                <Grid item md={6} sm={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Return Place of Journey</FormLabel>
                  <TextField
                    sx={{ marginTop: 3 }}
                    label='To Balasore'
                    placeholder='Return Place of Journey'
                    name='return_place_name'
                    type='text'
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <i className='ri-road-map-line' />
                        </InputAdornment>
                      ), readOnly: applicationDeteils[0]?.status != 5
                    }}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    value={formData.return_place_name}
                    onChange={e => handleFormChange('return_place_name', e.target.value)}
                    error={!!errors.return_place_name}
                    helperText={errors.return_place_name}
                  />
                </Grid>
              </>
            )}
            <Grid item md={12} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Family Member</FormLabel>
              <FormGroup row >
                {Families && Families.map(family => (
                  <FormControlLabel sx={{ width: '32%' }}
                    key={family.id}
                    control={
                      <Checkbox
                        checked={selectedFamilies.includes(family.id)}
                        onChange={e => handleFamilyChange(family.id, e.target.checked)}
                        disabled={family.id === 0 || (family.id !== 0 && applicationDeteils[0]?.status !== 5)}

                      />
                    }
                    label={family.label}
                  />
                ))}
              </FormGroup>
            </Grid>

            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>No. of Person</FormLabel>
              <TextField
                sx={{ marginTop: 3 }}
                label="No. of Person"
                name="visitor_number"
                type="number"
                fullWidth
                autoComplete="off"
                value={formData.visitor_number}
                onChange={e => {
                  handleFamilyChange(0, true);
                }}
                error={!!errors.visitor_number}
                helperText={errors.visitor_number}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-user-3-line' />
                    </InputAdornment>
                  ),
                  readOnly: applicationDeteils[0]?.status != 5
                }}
              />

            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                Expenditure Per Person
              </FormLabel>
              <TextField
                fullWidth
                placeholder=' Expenditure Per Person'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  ), readOnly: applicationDeteils[0]?.status != 5
                }}
                name='train_fare'
                value={formData.train_fare}
                onChange={e => {
                  if (e.target.value === '' || (!isNaN(e.target.value) && Number(e.target.value) >= 0)) {
                    handleFormChange('train_fare', e.target.value);

                    if (e.target.value !== '') {
                      handleFormChange('train_fare', e.target.value);
                    }
                  }
                }}
                error={!!errors.train_fare}
                helperText={errors.train_fare}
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
                  readOnly: applicationDeteils[0]?.status != 5
                }}
                className='mt-3'
                name='total_bill_amount'
                value={formData.train_fare * formData.visitor_number}
                onChange={e => handleFormChange('total_bill_amount', e.target.value)}
                error={!!errors.total_bill_amount}
                helperText={errors.total_bill_amount}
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
                value={toWords.convert(Number(formData.train_fare * formData.visitor_number))}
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
                value={applicationDeteils[0].userEmployeeID}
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
                value={applicationDeteils[0].employee_id}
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
                value={applicationDeteils[0].mobile}

              />
            </Grid>
            {LtaFiles.length > 0 && (
              <Grid item xs={12}>

                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                  Previously Uploaded Files
                </Typography>

                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                  {LtaFiles.map((file, index) => (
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


            {applicationDeteils[0]?.user_objection_comment && (
              <Grid item xs={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Requester comment against review</FormLabel>
                <Box className='mt-2'>
                  <TextField
                    fullWidth
                    placeholder='Comment'
                    value={formData.user_objection_comment}
                    multiline={true}
                    InputProps={{
                      readOnly: applicationDeteils[0]?.status != 5

                    }}
                    rows={4}
                    className='mt-3'
                    autoComplete='off'
                  />
                </Box>
              </Grid>
            )}

            {applicationDeteils[0]?.status == "5" && (
              <Grid item md={12} sm={12} xs={12} >
                <Box className='flex justify-end align-middle'>
                  <Button variant='contained' className='mt-3' type='submit'> Submit </Button>
                </Box>
              </Grid>
            )}

            <Grid item md={12} sm={12} xs={12} >
              <PermissionTab approvalHistory={approvalHistory} />

            </Grid>

          </Grid>


        </form>
      </Box>
    </>
  )
}

export default ViewltaReimbursement
