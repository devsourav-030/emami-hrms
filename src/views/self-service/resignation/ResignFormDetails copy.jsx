'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

/* MUI Imports */
import { useRouter } from 'next/navigation'

import dynamic from 'next/dynamic';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';

import axios from 'axios';
import dayjs from 'dayjs';
import Autocomplete from '@mui/material/Autocomplete';

import InputAdornment from '@mui/material/InputAdornment'

import Loader from '@/components/loder'

/* Internal Component Imports */
import Link from '@components/Link';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const approvalData = [
    { id: 1, label: 'Approve' },
    { id: 2, label: 'Reject' },
]



const ResignForm = ({ applicationDeteils, nodata, userType }) => {



    const router = useRouter();
    const [applicationstatus, setapplicationstatus] = useState(0);
    const [hr_head_approve, sethr_head_approve] = useState(0);
    const [department_head_approve, setdepartment_head_approve] = useState(0);
    const [report_user_approve, setreport_user_approve] = useState(0);
    const [usertype, setusertype] = useState(userType);

    useEffect(() => {
        if (nodata === false && applicationDeteils) {
            sethr_head_approve(applicationDeteils.hr_head_approve);
            setdepartment_head_approve(applicationDeteils.department_head_approve);
            setreport_user_approve(applicationDeteils.report_user_approve);
            setapplicationstatus(applicationDeteils.status);
        }
    }, [nodata, applicationDeteils]);

    const initialData = {
        fullName: applicationDeteils.firstname + ' ' + applicationDeteils.lastname || '',
        employeeCode: applicationDeteils.employee_id || '',
        designation: applicationDeteils.job_title || '',
        department: applicationDeteils.department || '',
        lastWorkingDay: dayjs(applicationDeteils.lastWorkingDay).format('YYYY-MM-DD') || '',
        resignCause: applicationDeteils.resignCause || '',
        reportUser: applicationDeteils.userReportingSAPEmpId || '',
        hr_head_approve: applicationDeteils.hr_head_approve || '',
        hr_head_comment: applicationDeteils.hr_head_comment || '',
        department_head_approve: applicationDeteils.department_head_approve || '',
        department_head_comment: applicationDeteils.department_head_comment || '',
        report_user_approve: applicationDeteils.report_user_approve || '',
        report_user_comment: applicationDeteils.report_user_comment || '',
        status: applicationDeteils.status || '',
    };



    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const validateForm = () => {
        const newErrors = {};


        if (!formData.hr_head_approve) {
            newErrors.hr_head_approve = 'Approveval is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // if (!validateForm()) return;

        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            setLoading(true);

            const updatedFormData = {
                ...formData,
                reg_id: applicationDeteils.reg_id,
                userType: userType,

            }

            const response = await axios.post('/api/self-service/resignation/approve-resignation', updatedFormData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
                router.push(`/self-service/resignation?type=${userType}`)
            } else {
                setFromErrorMessage(response.data.error);
            }

        } catch (error) {
            console.log(error);
            setFromErrorMessage('Unable to save data');
        } finally {
            setLoading(false); // Set loading to false after data fetch
        }
    };

    const removeApplication = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const response = await axios.post('/api/self-service/resignation/withdraw-resignation', { reg_id: applicationDeteils.reg_id });

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
                router.push(`/self-service/resignation?type=${userType}`)
            } else {
                setFromErrorMessage(response.data.error);
            }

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
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    RESIGNATION
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
                <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{formSuccessmessage}</Typography>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
                        {/* Name and Employee Code */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.fullName}
                                placeholder='Enter Name'
                                onChange={e => handleFormChange('fullName', e.target.value)}
                                className='mt-3'
                                error={!!errors.fullName} // Highlight input if error exists
                                helperText={errors.fullName} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.employeeCode}
                                placeholder='Enter Employee Code'
                                onChange={e => handleFormChange('employeeCode', e.target.value)}
                                className='mt-3'
                                error={!!errors.employeeCode} // Highlight input if error exists
                                helperText={errors.employeeCode} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>

                        {/* Department and Section */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.department}
                                placeholder='Enter Designation'
                                onChange={e => handleFormChange('department', e.target.value)}
                                className='mt-3'
                                error={!!errors.department} // Highlight input if error exists
                                helperText={errors.department} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />

                        </Grid>

                        {/* Designation and Contact Details */}
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={formData.designation}
                                placeholder='Enter Designation'
                                onChange={e => handleFormChange('designation', e.target.value)}
                                className='mt-3'
                                error={!!errors.designation} // Highlight input if error exists
                                helperText={errors.designation} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                            />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working Date</FormLabel>
                            <TextField
                                className='mt-3'

                                name="from"
                                type="date"
                                value={formData.lastWorkingDay}
                                onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                fullWidth
                                error={!!errors.lastWorkingDay} // Highlight input if error exists
                                helperText={errors.lastWorkingDay} // Display error message below input
                                InputProps={{
                                    readOnly: true,
                                }}
                                InputLabelProps={{ shrink: true }} />
                        </Grid>


                        {/* Description of Concern */}
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Resignation Cause</FormLabel>
                            <TinyMceEditor
                                value={formData.resignCause} // Editor content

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
                                onEditorChange={content => handleFormChange('resignCause', content)}

                            />
                            {errors.resignCause && (
                                <Typography sx={{ color: 'red', fontSize: '0.875rem', marginTop: 1 }}>
                                    {errors.resignCause}
                                </Typography>
                            )}
                        </Grid>
                        {userType === 'RU' && (
                            <>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Report User Approveval Status</FormLabel>
                                    <Autocomplete
                                        required
                                        disableCloseOnSelect
                                        id="combo-box-demo"
                                        options={approvalData}
                                        getOptionLabel={(option) => option.label}
                                        error={!!errors.report_user_approve} // Highlight input if error exists
                                        helperText={errors.report_user_approve}
                                        onChange={(event, newValue) => handleFormChange('report_user_approve', newValue?.id || '')}
                                        value={approvalData.find((approvalData) => approvalData.id === formData.report_user_approve) || null}
                                        renderInput={(params) => <TextField {...params} label="Approveval Status" />}
                                        className='mt-2'
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Report User Comment</FormLabel>
                                    <TextField
                                        fullWidth
                                        value={formData.report_user_comment}
                                        onChange={(e => handleFormChange("report_user_comment", e.target.value))}
                                        multiline
                                        maxRows={4}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-message-3-line' />
                                                </InputAdornment>
                                            )
                                        }} className='mt-3 mb-5' />
                                </Grid>
                            </>
                        )}
                        {report_user_approve == 1 && userType === 'DH' && (
                            <>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department Head Approveval Status</FormLabel>
                                    <Autocomplete
                                        required
                                        disableCloseOnSelect
                                        id="combo-box-demo"
                                        options={approvalData}
                                        getOptionLabel={(option) => option.label}
                                        error={!!errors.department_head_approve} // Highlight input if error exists
                                        helperText={errors.department_head_approve}
                                        onChange={(event, newValue) => handleFormChange('department_head_approve', newValue?.id || '')}
                                        value={approvalData.find((approvalData) => approvalData.id === formData.department_head_approve) || null}
                                        renderInput={(params) => <TextField {...params} label="Approveval Status" />}
                                        className='mt-2'
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department Head Comment</FormLabel>
                                    <TextField
                                        fullWidth
                                        value={formData.department_head_comment}
                                        onChange={(e => handleFormChange("department_head_comment", e.target.value))}
                                        multiline
                                        maxRows={4}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-message-3-line' />
                                                </InputAdornment>
                                            )
                                        }} className='mt-3 mb-5' />
                                </Grid>
                            </>
                        )}

                        {department_head_approve == 1 && userType === 'hr' && (
                            <>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>HR Approveval Status</FormLabel>
                                    <Autocomplete
                                        required
                                        disableCloseOnSelect
                                        id="combo-box-demo"
                                        options={approvalData}
                                        getOptionLabel={(option) => option.label}
                                        error={!!errors.hr_head_approve} // Highlight input if error exists
                                        helperText={errors.hr_head_approve}
                                        onChange={(event, newValue) => handleFormChange('hr_head_approve', newValue?.id || '')}
                                        value={approvalData.find((approvalData) => approvalData.id === formData.hr_head_approve) || null}
                                        renderInput={(params) => <TextField {...params} label="Approveval Status" />}
                                        className='mt-2'
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>HR Comment</FormLabel>
                                    <TextField
                                        fullWidth
                                        value={formData.hr_head_comment}
                                        onChange={(e => handleFormChange("hr_head_comment", e.target.value))}
                                        multiline
                                        maxRows={4}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position='start'>
                                                    <i className='ri-message-3-line' />
                                                </InputAdornment>
                                            )
                                        }} className='mt-3 mb-5' />
                                </Grid>
                            </>
                        )}

                        {/* Submit Button */}
                        <Grid item xs={12} className="flex justify-end align-middle">
                            {department_head_approve == 1 && hr_head_approve == 0 && applicationstatus == 2 && userType === 'hr' && (
                                <>
                                    <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                       Approve Application
                                    </Button>
                                </>
                            )}
                            {report_user_approve == 1 && department_head_approve == 0 && applicationstatus == 2 && userType === 'DH' && (
                                <>
                                    <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                       Approve Application
                                    </Button>
                                </>
                            )}
                            {applicationstatus == 0 && userType === 'RU' && (
                                <>
                                    <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                       Approve Application
                                    </Button>
                                </>
                            )}
                            {(applicationstatus == 0 && applicationstatus == 2) && userType === 'self' && (
                                <>
                                    <Button type="button" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2, paddingLeft: 5 }} onClick={removeApplication}>
                                        Withdraw Application
                                    </Button>
                                </>
                            )}
                            <Button variant='contained' sx={{ backgroundColor: "#1568B6", marginTop: 2, paddingLeft: 5, marginLeft: 5, }}>
                                <Link href={`/self-service/resignation?type=${userType}`}>Back</Link>
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
