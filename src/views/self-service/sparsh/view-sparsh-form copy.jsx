'use client'

// React Imports
import { useState, useEffect, useRef } from 'react';
import * as React from 'react';

import { useRouter } from 'next/navigation';

/* MUI Imports */
import dynamic from 'next/dynamic';

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';

import Divider from '@mui/material/Divider'

import { data } from 'autoprefixer';

import StepperComponent from '@components/stepper/stepper'

/* Internal Component Imports */
import Link from '@components/Link';





const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});




const Viewsparshform = ({ modedata, data }) => {


  const [mode, setmode] = useState(data[modedata])


  const router = useRouter()
  const steps = ['Approval Request Status', 'HR Approval'];
  const validationRules = [1, mode.hr_approved];


  const [userFullName, setuserFullName] = useState('');
  const [userEmployeeCode, setuserEmployeeCode] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [department, setDepartment] = useState([]);
  const [errormessage, setErrorMessage] = useState('');



  const [formData, setFormData] = useState({
    department: '',
    category: 'Staff',
    concern: 'Attendance / Leave / Salary',
    designation: '',
    mobileNumber: '',
    email: '',
    contractorname: '',
    jobDescription: ''
  });



  useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserEmployeeCode(token.username);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)



    // Fetch Department data from API
    const fetchDepartments = async () => {
      try {
        const response = await axios.get('/api/department-list');
        const departments = response.data;

        const formattedDepartments = departments.map(department => ({
          label: department.deptname,
          id: department.id
        }));

        setDepartment(formattedDepartments);
      } catch (error) {
        console.error('Error fetching Department list:', error);
      }
    };


    fetchDepartments();
  }, []);

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData)

    try {
      const response = await axios.post("/api/self-service/sparsh/save-sparsh", {
        formData,
        userFullName,
        userEmployeeCode,
        userReportingSAPEmpId

      });

      setErrorMessage(response.data.message);
      router.push('/self-service/sparsh');
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }
  };



  return (
    <>
      <Box>
        <Box className='flex justify-center'>
          <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
            <Grid item xs={12}>
              <Box sx={{ width: '100%' }} className='mb-5 mt-2 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                  Sparsh Approval Status
                </Typography>
                <Box className='mt-6'>
                  <StepperComponent
                    steps={steps}
                    initialActiveStep={0}
                    validationRules={validationRules} // Pass rules as a prop
                    failedSteps={[0]}
                  />
                </Box>
              </Box>
              <Divider variant='middle' className='my-8' />
              <Box sx={{ width: '100%' }}>
                <Typography className='capitalize font-semibold text-xl text-primary mx-5'>Sparsh</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Form Section */}
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <form className='flex justify-center' onSubmit={handleSubmit}>
          <Grid container spacing={5} className='pt-4 pb-2 max-is-[1024px] mx-0'>
            {/* Name and Employee Code */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={userFullName}
                placeholder='Enter Name'
                className='mt-3'
                inputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={userEmployeeCode}
                placeholder='Enter Employee Code'
                className='mt-3'
                inputProps={{ readOnly: true }}
              />
            </Grid>

            {/* Category */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>
                <RadioGroup
                  row
                  value={mode.category}

                >
                  <FormControlLabel value='Staff' control={<Radio />} label='Staff' />
                  <FormControlLabel value='Worker' control={<Radio />} label='Worker' />
                  <FormControlLabel value='Contract Worker' control={<Radio />} label='Contract Worker' />
                </RadioGroup>
              </FormControl>
            </Grid>

            {/* Department and Section */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={mode.department}
                placeholder='Enter Employee Code'

                className='mt-2'
              />
            </Grid>
            {formData.category === 'Contract Worker' && (
              <Grid item xs={6}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                  Name of the Contractor (in case of Contractor Worker)
                </FormLabel>
                <TextField
                  fullWidth
                  variant='outlined'
                  value={mode.contractorname}
                  placeholder='Enter Employee Code'

                  className='mt-2'
                />
              </Grid>
            )}

            {/* Concern */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Concern related to</FormLabel>
                <RadioGroup row value={mode.concern} >
                  <FormControlLabel
                    value='Attendance / Leave / Salary'
                    control={<Radio />}
                    label='Attendance / Leave / Salary'
                  />
                  <FormControlLabel value='PF / ESI' control={<Radio />} label='PF / ESI' />
                  <FormControlLabel value='Career / Job' control={<Radio />} label='Career / Job' />
                  <FormControlLabel value='Workplace Issues' control={<Radio />} label='Workplace Issues' />
                  <FormControlLabel value='Training' control={<Radio />} label='Training' />
                  <FormControlLabel value='Any other issues' control={<Radio />} label='Any other issues' />
                </RadioGroup>
              </FormControl>
            </Grid>

            {/* Designation and Contact Details */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={mode.designation}
                placeholder='Enter Designation'

                className='mt-3'
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={mode.mobile_number}
                placeholder='Enter Mobile Number'

                className='mt-3'
              />
            </Grid>

            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Email Address</FormLabel>
              <TextField
                fullWidth
                variant='outlined'
                value={mode.email}
                placeholder='Enter Email Address'

                className='mt-3'
              />
            </Grid>

            {/* Description of Concern */}
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>
              <Box className='mt-3'>
                <TinyMceEditor
                  value={mode.description} // Editor content
                  initialValue={mode.description}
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
                  onEditorChange={content => handleFormChange('jobDescription', content)}
                />
              </Box>
            </Grid>

            {/* Submit Button */}
            {/* <Grid item xs={12} className="flex justify-center">
              <Box className='flex justify-end align-middle'>
                <Link href={'/self-service/sparsh'}> <Button variant='outlined' type='submit' className='mt-3 ms-4'>
                  Back
                </Button></Link>
              </Box>
            </Grid> */}
          </Grid>
        </form>
      </Box>
    </>
  )
};

export default Viewsparshform;
