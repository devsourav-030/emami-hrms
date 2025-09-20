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
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';
import dynamic from 'next/dynamic';

/* Internal Component Imports */
import Link from '@components/Link';
import { data } from 'autoprefixer';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});

const SparshPage = () => {
  const router = useRouter()



  const [userFullName, setuserFullName] = useState('');
  const [userEmployeeCode, setuserEmployeeCode] = useState('');
  const [userReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [department, setDepartment] = useState([]);
  const [errormessage, setErrorMessage] = useState('');
  const [Success, setSuccessMessage] = useState("");
  const [error, setError] = useState(false);
  const [jobDescription, setjobDescription] = useState("")
  const [username, setUsername] = useState("")
  const [userHrHead, setuserHrHead] = useState("")
  const [userAccountHead, setuserAccountHead] = useState("")
  const [email, setemail] = useState("")
  const [formData, setFormData] = useState({
    department: '',
    category: 'Staff',
    concern: 'Attendance / Leave / Salary',
    designation: '',
    mobileNumber: '',
    contractorname: '',
  });



  useEffect(() => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserEmployeeCode(token.username);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)
    setUsername(token.username)
    setuserHrHead(token.userHrHead)
    setuserAccountHead(token.userAccountHead)
    setemail(token.userEmail)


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

    if (field === 'email') {
      if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
        setError(false); // Valid email
      } else {
        setError(true); // Invalid email
      }
    }
    if (field === 'mobileNumber') {
      if (/^(?!0+$)(\+\d{1,3}[- ]?)?(?!0+$)\d{10}$/.test(value)) {
        setError(false); // Valid mobile number
      } else {
        setError(true); // Invalid mobile number
      }
    }

    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      console.log(error)
      if (!error) {
        const response = await axios.post("/api/self-service/sparsh/save-sparsh", {
          formData,
          jobDescription,
          userFullName,
          userEmployeeCode,
          userReportingSAPEmpId,
          username,
          userHrHead,
          userAccountHead,
          email

        });
        setSuccessMessage(response.data.message);
        router.push('/self-service/sparsh');
      }
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    }

  };



  return (
    <Card className='m-5 p-5'>
      <CardContent>
        <Box className='flex justify-center'>
          <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
            <Grid item xs={12}>
              <Box className='flex justify-between'>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                  SPARSH
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Form Section */}

        <form className='flex justify-center' onSubmit={handleSubmit}>
          <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>

            {/* Name and Employee Code */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
              <TextField
                fullWidth
                autoComplete='off'
                variant="outlined"
                value={userFullName}
                placeholder='Enter Name'
                className='mt-3'
                inputProps={{ readOnly: true }}
                required
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
              <TextField
                fullWidth
                autoComplete='off'
                variant="outlined"
                value={userEmployeeCode}
                placeholder='Enter Employee Code'
                className='mt-3'
                inputProps={{ readOnly: true }}
                required
              />
            </Grid>


            {/* Category */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>
                <RadioGroup
                  row
                  value={formData.category}
                  onChange={e => handleFormChange('category', e.target.value)}
                  required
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
              <Autocomplete
                disableCloseOnSelect
                options={department}
                getOptionLabel={(option) => option.label}
                onChange={(event, newValue) => handleFormChange('department', newValue ? newValue.label : '')}
                renderInput={(params) => <TextField {...params} label="Department" required />}
                className='mt-2'
              />
            </Grid>
            {formData.category === 'Contract Worker' && (
              <Grid item xs={6}>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Contractor (in case of Contractor Worker)</FormLabel>
                <TextField
                  fullWidth
                  autoComplete='off'
                  variant="outlined"
                  value={formData.contractorname}
                  placeholder='Enter Employee Code'
                  onChange={e => handleFormChange('contractorname', e.target.value)}
                  className='mt-2'
                  required
                />
              </Grid>
            )}

            {/* Concern */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Concern related to</FormLabel>
                <RadioGroup
                  row
                  value={formData.concern}
                  onChange={e => handleFormChange('concern', e.target.value)}
                  required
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
                autoComplete='off'
                variant="outlined"
                value={formData.designation}
                placeholder='Enter Designation'
                onChange={e => handleFormChange('designation', e.target.value)}
                className='mt-3'
                required
              />
            </Grid>
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
              <TextField
                fullWidth
                autoComplete='off'
                type='number'
                variant="outlined"
                value={formData.mobileNumber < 0 ? "" : formData.mobileNumber}
                helperText={error ? "Please enter a 10-digit phone number" : ""}
                error={error}
                placeholder='Enter Mobile Number'
                onChange={e => handleFormChange('mobileNumber', e.target.value)}
                className='mt-3'
                required
              />
            </Grid>

            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Email Address</FormLabel>
              <TextField
                fullWidth
                autoComplete='off'
                variant="outlined"
                value={email}
                placeholder='Enter Email Address'
                helperText={error ? "Please enter a valid email address" : ""}
                error={error}
                className='mt-3'
                required
              />
            </Grid>

            {/* Description of Concern */}
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>
              <TinyMceEditor
                // Editor content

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
                onEditorChange={content => setjobDescription(content)}
                required
              />
            </Grid>
            <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
            <div style={{ color: "green", textAlign: "center" }}>{Success}</div>
            {/* Submit Button */}
            <Grid item xs={12} className="flex justify-end">
              <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default SparshPage;
