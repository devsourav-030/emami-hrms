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


import Loader from '@/components/loder'
import StepperComponent from '@components/stepper/stepper'

/* Internal Component Imports */
import Link from '@components/Link'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false
})

const approvalData = [
    { id: 1, label: 'Approve' },
    { id: 2, label: 'Reject' }
]

const ResignForm = ({ applicantsRawData, nodata, index }) => {
    console.log(applicantsRawData, index);

    

    const router = useRouter()
    const [applicationstatus, setapplicationstatus] = useState(0)
    const [ru_approve, setru_approve] = useState(0)
    const [hr_approve, sethr_approve] = useState(0)
    const [ceo_approve, setceo_approve] = useState(0)


    useEffect(() => {
        if (nodata === false && applicationDeteils) {
            setru_approve(applicationDeteils.ru_approve)
            sethr_approve(applicationDeteils.hr_approve)
            setceo_approve(applicationDeteils.ceo_approve)
            setapplicationstatus(applicationDeteils.status)
        }
    }, [nodata, applicationDeteils])
    console.log('applicationDeteils', applicationDeteils);

    const initialData = {
        fullName: applicationDeteils.firstname + ' ' + applicationDeteils.lastname || '',
        employeeCode: applicationDeteils.employee_id || '',
        designation: applicationDeteils.job_title || '',
        department: applicationDeteils.department || '',
        lastWorkingDay: dayjs(applicationDeteils.lastWorkingDay).format('DD-MM-YYYY') || '',
        request_release_date: dayjs(applicationDeteils.request_release_date).format('DD-MM-YYYY') || '',
        resignCause: applicationDeteils.resignCause || '',
        reportUser: applicationDeteils.userReportingSAPEmpId || '',
        ru_approve: applicationDeteils.ru_approve || '',
        hr_approve: applicationDeteils.hr_approve || '',
        ceo_approve: applicationDeteils.ceo_approve || '',
        status: applicationDeteils.status || ''
    }

    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [formErrormessage, setFromErrorMessage] = useState('')
    const [formSuccessmessage, setFormSuccessMessage] = useState('')
    const [permission, setPermission] = React.useState('')
    const [reason, setReason] = React.useState('')



    const handleSubmit = async e => {
        e.preventDefault();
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
                setFormData(initialData) // Reset form to initial values
                setErrors({})
                setFromErrorMessage('')
                router.push(`/self-service/resignation?type=${userType}`)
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

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    const handlePermissionChange = event => {
        setPermission(event.target.value)
        setReason('')
    }

    const handleReasonChange = event => {
        setReason(event.target.value)
    }

    const steps = ['Approval Request Sent', 'Dept. Head Approval', 'HR Approval', 'CEO Approval']

    // Pass validation rules as an array
    const validationRules = [1, { ru_approve }, { hr_approve }, { ceo_approve }] // Step 2 is invalid (for example)


    return (

        <Card className='m-5 p-5'>
            <CardContent>
                <Box sx={{ width: '100%' }} className='my-5 '>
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
                    <Grid container spacing={5}>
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

                                <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                    <Typography className='font-semibold text-base text-gray-800 mr-2'>
                                        Name of the Employee:
                                    </Typography>
                                    <Typography>{initialData.fullName}</Typography>
                                </Box>
                                <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                    <Typography className='font-semibold text-base text-gray-800 mr-2'>Employee Code:</Typography>
                                    <Typography>{formData.employeeCode}</Typography>
                                </Box>
                                <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                    <Typography className='font-semibold text-base text-gray-800'>Department:</Typography>
                                    <Typography className='ml-2'>{applicationDeteils.department}</Typography>
                                </Box>
                                <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                    <Typography className='font-semibold text-base text-gray-800'>Designation:</Typography>
                                    <Typography className='ml-2'>{initialData.designation}</Typography>
                                </Box>
                                <Box className='flex items-center w-full sm:w-1/2 my-3 '>
                                    <Typography className='font-semibold text-base text-gray-800'>Last Working Date:</Typography>
                                    <Typography className='ml-2'>{initialData.lastWorkingDay}</Typography>
                                </Box>
                                <Box className='flex items-center w-full sm:w-1/2 my-3'>
                                    <Typography className='font-semibold text-base text-gray-800'>Request Release Date:</Typography>
                                    <Typography className='ml-2'>{initialData.request_release_date}</Typography>
                                </Box>
                                <Box className='mb-4'>
                                    <Typography className='font-semibold text-base text-gray-800'>Resignation Cause:</Typography>
                                    <Box
                                        className='mt-2 text-gray-700'
                                        dangerouslySetInnerHTML={{ __html: applicationDeteils.resignCause }}
                                    />
                                </Box>
                            </Box>
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12} className='flex justify-end mt-2'>
                            {(applicationstatus === 0 || applicationstatus === 2) && (
                                <>
                                    <Button
                                        type='button'
                                        variant='contained'
                                        sx={{ backgroundColor: '#1568B6', marginTop: 2 }}
                                        onClick={removeApplication}
                                    >
                                        Withdraw Application
                                    </Button>
                                </>
                            )}
                            <Button variant='contained' color='secondary' sx={{ marginTop: 2, marginLeft: 2 }}>
                                <Link href={`/self-service/resignation`}>Back</Link>
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>

    )
}

export default ResignForm
