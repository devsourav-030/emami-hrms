'use client'

// React Imports
import { useState, useEffect, useRef } from 'react';
import * as React from 'react';
import { useRouter } from 'next/navigation';

/* MUI Imports */
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputAdornment from '@mui/material/InputAdornment'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';
import dynamic from 'next/dynamic';
import StepperComponent from '@components/stepper/stepper'
/* Internal Component Imports */
import Link from '@components/Link';
import { data } from 'autoprefixer';
import Divider from '@mui/material/Divider'


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});

const Viewsparshform = ({ mode }) => {

  const router = useRouter()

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

  const steps = ['Approval Request Status', 'HR Approval', 'Account Approval'];

  // Pass validation rules as an array
  const validationRules = [1, mode.hr_approved, mode.account_approved];



  const [userFullName, setuserFullName] = useState('');
  const [userEmployeeCode, setuserEmployeeCode] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [department, setDepartment] = useState([]);
  const [errormessage, setErrorMessage] = useState('');
  const [updateData, setUpdateData] = useState({ comments: "", approvalStatus: "" });


  const handleFormUpdateChange = (field, value) => {
    setUpdateData({ ...updateData, [field]: value });
  };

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

  const defaultStatusValue = mode.hr_approved;
  const selectedStatus = approvalStatus.find(status => status.id === defaultStatusValue);
  const isReadOnly = selectedStatus?.id === 1;




  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    const modeid = mode.sid
    e.preventDefault();
    console.log(updateData)
    try {
      const response = await axios.post("/api/self-service/sparsh/save-sparsh-hr-approve", {
        updateData,
        modeid,

      });
      setErrorMessage(response.data.message);
      window.location.reload();
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }
  };



  return (
    <>
      {/* <Box className="mx-5">
        <Typography className='capitalize font-semibold text-xl text-primary mb-6'>SPARSH - Approval Status</Typography>
        <Box className='mt-6'>
          <StepperComponent
            steps={steps}
            initialActiveStep={0}
            validationRules={validationRules} // Pass rules as a prop
            failedSteps={[0]}
          />
        </Box>
      </Box> */}
      <Box className='mx-5 mt-5'>
        <Grid container spacing={0}>
          <Grid item xs={12}>
            <Box className='flex justify-between'>
              <Typography variant="h4" sx={{ color: '#1568B6' }} className='text-xl font-semibold'>
                SPARSH
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider variant="middle" className='mb-2 mt-5' />
        {/* Form Section */}
        <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
        <form className='flex justify-center' onSubmit={handleSubmit}>
          <Grid container spacing={5} className='mt-1'>

            {/* Name and Employee Code */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                value={mode.name}
                placeholder='Enter Name'
                className='mt-3'
                inputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                value={mode.employee_id}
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
                // onChange={e => handleFormChange('category', e.target.value)}
                >
                  <FormControlLabel value="Staff" control={<Radio />} label="Staff" />
                  <FormControlLabel value="Worker" control={<Radio />} label="Worker" />
                  <FormControlLabel value="Contract Worker" control={<Radio />} label="Contract Worker" />
                </RadioGroup>
              </FormControl>
            </Grid>

            {/* Department and Section */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
              {/* <Autocomplete
                disableCloseOnSelect
                options={department}
                getOptionLabel={(option) => option.label}
                onChange={(event, newValue) => handleFormChange('department', newValue.label)}
                renderInput={(params) => <TextField {...params} label="Department" />}
                className='mt-2'
              /> */}
              <TextField
                fullWidth
                variant="outlined"
                value={mode.department}
                placeholder='Enter Employee Code'

                className='mt-2'
              />
            </Grid>
            {formData.category === 'Contract Worker' && (
              <Grid item xs={6}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Contractor (in case of Contractor Worker)</FormLabel>
                <TextField
                  fullWidth
                  variant="outlined"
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
                <RadioGroup
                  row
                  value={mode.concern}

                >
                  <FormControlLabel value="Attendance / Leave / Salary" control={<Radio />} label="Attendance / Leave / Salary" />
                  <FormControlLabel value="PF / ESI" control={<Radio />} label="PF / ESI" />
                  <FormControlLabel value="Career / Job" control={<Radio />} label="Career / Job" />
                  <FormControlLabel value="Workplace Issues" control={<Radio />} label="Workplace Issues" />
                  <FormControlLabel value="Training" control={<Radio />} label="Training" />
                  <FormControlLabel value="Any other issues" control={<Radio />} label="Any other issues" />
                </RadioGroup>
              </FormControl>
            </Grid>

            {/* Designation and Contact Details */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                value={mode.designation}
                placeholder='Enter Designation'

                className='mt-3'
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                value={mode.mobile_number}
                placeholder='Enter Mobile Number'

                className='mt-3'

              />
            </Grid>

            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Email Address</FormLabel>
              <TextField
                fullWidth
                variant="outlined"
                value={mode.email}
                placeholder='Enter Email Address'

                className='mt-3'
              />
            </Grid>

            {/* Description of Concern */}
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>

              <TinyMceEditor
                value={mode.description}// Editor content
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

              />

            </Grid>
            <Grid item md={12} sm={12} xs={12} c className='mt-10 mb-4'>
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
                    className="mt-2"
                  />
                </Grid>
                <Grid item md={12} sm={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Comments</FormLabel>
                  <TextField
                    fullWidth
                    placeholder={mode.hr_comments}
                    // defaultValue={mode.travel[0].hr_comments}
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
      </Box >
    </>
  );
};

export default Viewsparshform;
