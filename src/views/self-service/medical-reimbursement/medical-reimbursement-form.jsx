'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import Link from 'next/link'

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete, FormControl, MenuItem, InputLabel, Select } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';

import { styled } from '@mui/material/styles';



import Loader from '@/components/loder';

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

const MedicalReimbursement = ({ relationOptions }) => {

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




  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');
  const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
  const [errormessage, setErrorMessage] = useState('');
  const [words, setWords] = useState('');
  const [successMessage, setSuccessMessage] = useState("");
  const [errormessageform, setErrorMessageForm] = useState('');
  const [formSuccess, setformSuccess] = useState("")
  const [userHrHead, setuserHrHead] = useState("")
  const [userAccountHead, setuserAccountHead] = useState("")
  const [filename, setfilename] = useState("")
  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([])

  const [patientName, setPatientName] = useState()
  const [relation, setRelation] = useState(0);

  //const [relativeName, setRelativeName] = useState([])
  const [employeeID, setEmployeeID] = useState()
  const [relationID, setRelationID] = useState()
  const token = JSON.parse(window.localStorage.getItem('tokenData'));

  const initialData = {
    approvalYear: '',
    totalBillAmount: '',
    medical: '',
    family_id: '0',
  };

  const [formData, setFormData] = useState(initialData);

  useEffect(() => {


    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setuserBusinessUnitId(token.userBusinessUnitId)
    setuserHrHead(token.userHrHead)
    setuserAccountHead(token.userAccountHead)
    setEmployeeID(token.userID)
    setPatientName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);

  }, [])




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
        setErrorMessageForm('File size exceeds 1 MB');


        return;

        // return;
      }

      const Madicalformdata = new FormData();

      Madicalformdata.append('medical', selectedFile);

      try {
        // Send file to the API
        //setLoading(true);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    formData.employee_id = UserName;
    formData.module_id = 15;
    formData.family_id = relationID;
    formData.userBusinessUnitId = userBusinessUnitId;
    formData.userFunctionHead = token.userFunctionHead;
    formData.userDepartmentHead = token.userDepartmentHead;
    formData.userSectionHead = token.userSectionHead;


    setLoading(true);

    try {
      const response = await axios.post("/api/self-service/medical-reimbursement/save", formData);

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


  const handleRelationwithPatientChange = async (event) => {
    const newRelationID = event.target.value;

    setRelation(newRelationID);
    setRelationID(newRelationID);

    if (newRelationID > 0) {
      const relatives = await fetchFamilyMember(employeeID, newRelationID);
    } else {
      setPatientName(userFullName);
    }
  };

  // Fetch relative list
  const fetchFamilyMember = async (employeeID, relationID) => {
    try {
      const response = await axios.post(`/api/hr/employee/family/get-relative`, { employeeID: employeeID, relationID: relationID });
      const relative = response.data[0];

      setPatientName(relative.family_name);
    } catch (error) {
      console.error('Error fetching relative list:', error);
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

  if (loading) {
    return <Loader />;
  }

  return (
    <Box>
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Mediclaim Reimbursement</Typography>
      </Box>
      <Divider variant="middle" className='mb-2' />
      <Box>
        <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
        <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div>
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
                onChange={(event, newValue) => handleFormChange('approvalYear', newValue ? newValue.label : '')}
                renderInput={(params) => <TextField {...params} label="Year" required autoComplete='off' />}
                className='mt-3'

              />
            </Grid>


            <Grid item md={5} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Your Name</FormLabel>
              <TextField
                fullWidth
                value={userFullName}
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
                value={userJobTitle}
                onChange={e => handleFormChange('designation', e.target.value)}
                className='mt-3'
                required
                autoComplete='off'
              />

            </Grid>


            {/*Relation with Patient*/}
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                Select Relation with Patient
              </FormLabel>
              <FormControl fullWidth className='mt-3'>
                <Select

                  //label="Select Relation with Patient"
                  value={relation}
                  onChange={handleRelationwithPatientChange}
                >
                  {/* Option for self */}
                  <MenuItem value={0}>Self</MenuItem>
                  {relationOptions.length > 0 &&
                    relationOptions.map((rel, index) => (
                      <MenuItem key={index} value={rel.id}>
                        {rel.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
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
                  ),

                }}
                InputLabelProps={{ shrink: true }}
                fullWidth
                value={patientName}
                disabled
                required

              />

            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Bill Amount</FormLabel>
              <TextField
                type='text'
                fullWidth
                placeholder='Enter Bill Amount'
                value={formData.totalBillAmount}
                onChange={(e => {

                  if (!isNaN(e.target.value) && Number(e.target.value) >= 0) {
                    setWords(toWords.convert(Number(e.target.value)));
                    handleFormChange("totalBillAmount", e.target.value > 0 ? e.target.value : "")
                  }

                })}
                min={0}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='ri-money-rupee-circle-line' />
                    </InputAdornment>
                  )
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
                value={words === "Zero" ? "" : words}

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
            <Grid item xs={12}>

              <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '0' }}>Upload Supporting Documents</Typography>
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
                  Get Mediclaim Checklist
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
              <Typography sx={{ color: 'red', mt: 2 }}>{errormessageform}</Typography>

              <Typography sx={{ color: 'green', mt: 2 }}>{successMessage}</Typography>
            </Grid>
          </Grid>
          <Box className='flex justify-end align-middle'>

            <Button variant='contained' className='mt-3' type='submit'> Submit </Button>
            {/* <Link href={'/self-service/medical-reimbursement'}> <Button variant='outlined' type='submit' className='mt-3 ms-4'>
              Back
            </Button></Link> */}
          </Box>
        </form>
      </Box>
    </Box>
  )
}

export default MedicalReimbursement
