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
    const [loading, setLoading] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [currentTab, setCurrentTab] = React.useState(0);

    const [successMessage, setSuccessMessage] = useState("");

    const handleChangeTab = (event, newValue) => {
        setCurrentTab(newValue);
    };

    const initialData = {
        approvalYear: applicationDeteils[0].approva_year,
        totalBillAmount: applicationDeteils[0].total_bill_amount,
        mid: applicationDeteils[0].mid,
        medical: '',
    };

    const [formData, setFormData] = useState(initialData);


    const filePath = `/upload/medicalfile/`

    const handleSubmit = async (e) => {
        e.preventDefault();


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
                <form onSubmit={handleSubmit} className='px-6'>

                    <Grid container spacing={5}>
                        <Grid item md={12} sm={12} xs={12}>
                            <Typography component={'p'}>Dear Sir,<br />
                                Please reimburse the following expenses incurred by me towards purchasing medicines for myself & my dependants during the year
                            </Typography>

                        </Grid>
                        <Grid item md={6} sm={6} xs={6}>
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


                        <Grid item md={6} sm={12} xs={12}>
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
                                    readOnly: applicationDeteils[0]?.status != 5

                                }}

                                className='mt-3'
                                required
                                autoComplete='off'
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
                                    readOnly: applicationDeteils[0]?.status != 5

                                }}
                                value={applicationDeteils[0].job_title}
                                onChange={e => handleFormChange('designation', e.target.value)}
                                className='mt-3'
                                required
                                autoComplete='off'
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
                                    readOnly: applicationDeteils[0]?.status != 5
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

                        {medicalFiles.length > 0 && (
                            <Grid item xs={12}>
                                <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                    Previously Uploaded Files
                                </Typography>

                                <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                    {medicalFiles.map((file, index) => (
                                        <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                            <a href={`${filePath}${file.file_name}`} download>
                                                <Button
                                                    component="label"
                                                    role={undefined}
                                                    variant="contained"
                                                    required
                                                    tabIndex={-1}
                                                    startIcon={<i className="ri-file-download-line" />}
                                                >
                                                    {file.file_name} {/* Show file name on button */}
                                                </Button>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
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

export default ViewMedicalReimbursement
