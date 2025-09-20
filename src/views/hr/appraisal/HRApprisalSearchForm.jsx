'use client';
import React, { useState, useEffect } from 'react';


import { useRouter } from 'next/navigation';

import { TextField, Button, Grid, FormLabel, Card, CardContent, Typography, Box, Autocomplete, Table, TableContainer, TableHead, TableBody, TableCell, TableRow } from '@mui/material';



import Loader from '@/components/loder';



const ReportForm = ({ FYY, Bunits, alert, department }) => {
  const router = useRouter();
  const token = JSON.parse(window.localStorage.getItem('tokenData'));

  const initialData = {
    'userID': token.username,
    'userBusinessUnitId': token.userBusinessUnitId,
    financial_year: '',
    business_unit: '',
    department_id: '',
  };

  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [ReportData, setReportData] = useState([]);
  const [oneBackFY, setoneBackFY] = useState([]);
  const [twoBackFY, settwoBackFY] = useState([]);
  const [threeBackFY, setthreeBackFY] = useState([]);
  const [CurrentFY, setCurrentFY] = useState([]);
  const [showReport, setShowReport] = useState(false);





  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });

  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.business_unit) newErrors.branch = 'Branch is required';
    if (!formData.department_id) newErrors.fromDate = 'Department is required';
    if (!formData.financial_year) newErrors.toDate = 'To Date is required';


    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (validateForm())
      router.push(`/appraisal/hr-appraisals-listing?bid=${formData.business_unit}&DEPT=${formData.department_id}&FY=${formData.financial_year}`)

  };



  return (
    <>
      <Card>
        <CardContent className='P-6 m-8'>
          <form onSubmit={handleSend} style={{ width: '100%', margin: 'auto' }}>
            <Grid container spacing={5}>
              <Grid item md={12} xs={12} sm={12}>
                <Typography component='h3' color='primary' className='font-semibold text-2xl'>
                  Hr Appraisal
                </Typography>
              </Grid>
              {alert && <Grid item md={12} xs={12} sm={12}>{alert}</Grid>}
              <Grid item md={4} xs={12} sm={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Branch </FormLabel>
                <Autocomplete
                  disableCloseOnSelect
                  options={Bunits}
                  getOptionLabel={(option) => option.label}

                  onChange={(event, newValue) => {
                    handleFormChange('business_unit', newValue?.id || '');

                  }}
                  value={Bunits.find((b) => b.id === formData.business_unit) || null}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Business Unit"
                      error={!!errors.business_unit}
                      helperText={errors.business_unit}
                    />
                  )}
                  className='mt-3'
                />
              </Grid>
              <Grid item md={4} xs={12} sm={12}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Department </FormLabel>
                <Autocomplete
                  disableCloseOnSelect
                  options={department}
                  getOptionLabel={(option) => option.label}
                  onChange={(event, newValue) => handleFormChange('department_id', newValue?.id || '')}
                  value={department.find((b) => b.id === formData.department_id) || null}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="department"
                      error={!!errors.department_id}
                      helperText={errors.department_id}
                    />
                  )}
                  className='mt-3'
                />
              </Grid>
              <Grid item md={4} xs={12} sm={12} className='pb-3'>
                <Box className='mb-3'>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                    Select Financial Year
                  </FormLabel>
                </Box>
                <Box className='mt-3'>
                  <Autocomplete
                    disableCloseOnSelect
                    options={FYY}
                    getOptionLabel={(option) => option.label}
                    onChange={(event, newValue) => handleFormChange('financial_year', newValue?.id || '')}
                    value={FYY.find((b) => b.id === formData.financial_year) || null}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Financial Year"
                        error={!!errors.financial_year}
                        helperText={errors.financial_year}
                      />
                    )}
                    className='mt-3'
                  />
                </Box>
              </Grid>
            </Grid>
            <Box className='flex justify-end align-middle'>
              <Button variant='contained' className='mt-3' type='submit'>
                Genarate Report
              </Button>
            </Box>
            {loading && <Loader />}
          </form>
        </CardContent>
      </Card>
    </>
  );

};

export default ReportForm;
