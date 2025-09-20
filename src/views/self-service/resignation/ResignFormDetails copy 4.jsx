'use client'

// React Imports
import { useState, useEffect } from 'react'
import * as React from 'react'

/* MUI Imports */
import { useRouter } from 'next/navigation'

import dynamic from 'next/dynamic'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import {
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Paper,
} from '@mui/material'
import axios from 'axios'
import dayjs from 'dayjs'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { styled } from '@mui/material/styles';


import Loader from '@/components/loder'
import StepperComponent from '@components/stepper/stepper'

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

/* Internal Component Imports */
import Link from '@components/Link'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false
})

const approvalData = [
    { id: 1, label: 'Approve' },
    { id: 2, label: 'Reject' }
]



function isWithinLast15Days(lastWorkingDay) {
    // Parse the input date using dayjs
    const lastDay = dayjs(lastWorkingDay, 'DD-MM-YYYY');

    // Get today's date
    const today = dayjs();

    // Calculate the absolute difference in days
    const diffInDays = lastDay.diff(today, 'day');

    if (diffInDays > 0) {
        return true;
    } else {
        return false;
    }
}





const ResignForm = ({ applicationDeteilsRows, nodata, index }) => {
    const [applicationDeteils, setApplicationDeteils] = useState(null);
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState('');
    const tokenData = localStorage.getItem('tokenData');
    const parsedData = JSON.parse(tokenData);
    const [formData, setFormData] = useState(null)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [formErrormessage, setFromErrorMessage] = useState('')
    const [formSuccessmessage, setFormSuccessMessage] = useState('')
    const [permission, setPermission] = React.useState('')
    const [reason, setReason] = React.useState('')

    useEffect(() => {
        const selectedDetails = applicationDeteilsRows.find((e) => e.reg_id == index);

        setApplicationDeteils(selectedDetails || null);
    }, [applicationDeteilsRows, index]);

    useEffect(() => {
        // Populate initialData only if applicationDeteils is set
        if (applicationDeteils) {
            const newData = {
                fullName: applicationDeteils.firstname && applicationDeteils.lastname
                    ? `${applicationDeteils.firstname} ${applicationDeteils.lastname}`
                    : "",
                employeeCode: applicationDeteils.employee_id || "",
                designation: applicationDeteils.job_title || "",
                department: applicationDeteils.department || "",
                lastWorkingDay: applicationDeteils.last_working_day ? applicationDeteils.last_working_day : "",
                request_release_date: applicationDeteils.request_release_date ? applicationDeteils.request_release_date : "",
                resignCause: applicationDeteils.resignCause || "",
                reportUser: applicationDeteils.userReportingSAPEmpId || "",
                ru_approve: applicationDeteils.ru_approve || "",
                hr_approve: applicationDeteils.hr_approve || "",
                ceo_approve: applicationDeteils.ceo_approve || "",
                status: applicationDeteils.status || "",
                reg_id: applicationDeteils.reg_id || "",
                brach_hr: applicationDeteils.brach_hr || "",
                status: applicationDeteils.status || "",
                is_uploded: applicationDeteils.is_uploded || "",
                upload_file: applicationDeteils.upload_file || "",
                uploded_on: applicationDeteils.uploded_on ? applicationDeteils.uploded_on : "",
                created_time: applicationDeteils.created_time ? dayjs(applicationDeteils.created_time).format("DD-MM-YY HH:mm:ss") : "",

            };


            setFormData(newData);
        }
    }, [applicationDeteils]);


    const handleSubmit = async (e) => {
        e.preventDefault();

    };


    let DownloadFile = "";

    if (parsedData.userBusinessUnitId == 2) {
        DownloadFile = "NO_DUES_PLANT.pdf";
    } else {
        DownloadFile = "NO_DUES_HO.pdf";
    }

    const removeApplication = async e => {
        e.preventDefault()

        try {
            setLoading(true)

            const response = await axios.post('/api/self-service/resignation/withdraw-resignation', {
                reg_id: applicationDeteils.reg_id
            })

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message)
                setErrors({})
                setFromErrorMessage('')
                window.location.reload();
            } else {
                setFromErrorMessage(response.data.error)
            }
        } catch (error) {
            console.log(error)
            setFromErrorMessage('Unable to save data')
        } finally {
            setLoading(false) // Set loading to false after data fetch
        }
    }

    if (loading || !formData) {
        return <Loader /> // You can customize this loading indicator
    }

    const handlePermissionChange = event => {
        setPermission(event.target.value)
        setReason('')
    }

    const handleReasonChange = event => {
        setReason(event.target.value)
    }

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
                // Send file to the API
                const response = await axios.post('/api/self-service/resignation/file-upload', ResumeFormData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    let uplodedFile = response.data.fileName;

                    try {
                        setErrorMessage('');
                        setSuccessMessage('');

                        const response = await axios.post('/api/self-service/resignation/full-final-update', {
                            reg_id: applicationDeteils.reg_id,
                            upload_file: uplodedFile,
                            uploded_on: dayjs().format('YYYY-MM-DD'),
                        });

                        if (response.status === 200) {
                            setSuccessMessage(response.data.message);
                            window.location.reload();
                        } else {
                            setErrorMessage('File upload failed');
                        }
                    } catch (error) {
                        setErrorMessage('File Save Issue');
                    }

                    setSuccessMessage(response.data.message);
                } else {
                    setErrorMessage('File upload failed');
                }
            } catch (error) {
                console.error(error);
                setErrorMessage('Unable to upload file');
            }



        }


    };

    let steps = []
    let validationRules = []






    if (formData.status == 4) {
        steps = ['Approval Request Sent', 'Withdraw Request']
        validationRules = [1, 4] // Step 2 is invalid (for example)
    } else {
        steps = ['Approval Request Sent', 'Dept. Head Approval', 'HR Approval', 'CEO Approval']
        validationRules = [1, formData.ru_approve, formData.hr_approve, formData.ceo_approve] // Step 2 is invalid (for example)
    }

    return (


        <Box sx={{ minWidth: '80vw' }}>
            <Box sx={{ width: '100%' }}>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Resign Form - Approval Status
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
            {/* Form Section */}
            <form onSubmit={handleSubmit} className='p-4 mt-8'>
                <Grid container spacing={0}>
                    <Grid item md={12} xs={12} className='block m-auto'>
                        <Box className='flex justify-between mb-0'>
                            <Typography className='text-xl font-semibold text-primary'>My Resignation Details</Typography>
                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                                {formErrormessage}
                            </Typography>
                            <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                                {formSuccessmessage}
                            </Typography>
                        </Box>
                        <Box className='md:mr-3'>
                            {/* Row 1: Name and Employee Code */}

                            <Box className='flex items-center w-full sm:w-1/2 mt-3 '>
                                <Typography className='font-semibold text-base text-gray-800 mr-2'>
                                    Name of the Employee:
                                </Typography>
                                <Typography>{formData.fullName}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                <Typography className='font-semibold text-base text-gray-800 mr-2'>Employee Code:</Typography>
                                <Typography>{formData.employeeCode}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                <Typography className='font-semibold text-base text-gray-800'>Department:</Typography>
                                <Typography className='ml-2'>{formData.department}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                <Typography className='font-semibold text-base text-gray-800'>Designation:</Typography>
                                <Typography className='ml-2'>{formData.designation}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                <Typography className='font-semibold text-base text-gray-800'>Apply On:</Typography>
                                <Typography className='ml-2'>{formData.created_time}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                <Typography className='font-semibold text-base text-gray-800'>Last Working Date:</Typography>
                                <Typography className='ml-2'>{dayjs(formData.lastWorkingDay).format('DD-MM-YYYY')}</Typography>
                            </Box>
                            <Box className='flex items-center w-full sm:w-1/2 my-3'>
                                <Typography className='font-semibold text-base text-gray-800'>Request Release Date:</Typography>
                                <Typography className='ml-2'>{dayjs(formData.request_release_date).format('DD-MM-YYYY')}</Typography>
                            </Box>
                            <Box className='mb-1'>
                                <Typography className='font-semibold text-base text-gray-800'>Resignation Cause:</Typography>
                                <Box
                                    className='mt-2 text-gray-700'
                                    dangerouslySetInnerHTML={{ __html: formData.resignCause }}
                                />
                            </Box>
                        </Box>
                    </Grid>

                    {/* Submit Button */}

                    {(formData.status == 0 || formData.status == 2) && (
                        <Grid item xs={12} className='flex justify-end mt-2'>
                            <Button
                                type='button'
                                variant='contained'
                                sx={{ backgroundColor: '#1568B6', marginTop: 2 }}
                                onClick={removeApplication}
                            >
                                Withdraw Application
                            </Button>
                        </Grid>
                    )}


                    <Grid item xs={12}>
                        <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{errormessage}</Typography>
                        <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{successmessage}</Typography>
                    </Grid>
                    <Grid item xs={12} className='flex justify-end'>
                        {(formData.status == 1 && formData.is_uploded == 0 && isWithinLast15Days(formData.lastWorkingDay)) && (
                            <>
                                <Grid item xs={12} className='flex items-center justify-between '>
                                    <Box>
                                        <Button
                                            component="label"
                                            role={undefined}
                                            variant="contained"
                                            required
                                            tabIndex={-1}
                                            startIcon={<i className='ri-upload-cloud-2-line' />}
                                        >
                                            Upload file
                                            <VisuallyHiddenInput
                                                type="file"
                                                onChange={handleFileChange}
                                                multiple
                                            />
                                        </Button>
                                    </Box>
                                    <Link href={`/documents/${DownloadFile}`} download={`${DownloadFile}`} target="_blank">
                                        <Button
                                            type='button'
                                            variant='contained'
                                            sx={{ backgroundColor: '#1568B6', marginTop: 2 }}
                                            startIcon={<i className='ri-download-cloud-2-line' />}
                                        >  Download
                                        </Button>
                                    </Link>
                                </Grid>

                            </>


                        )}

                    </Grid>

                </Grid>
            </form>
        </Box>


    )
}

export default ResignForm
