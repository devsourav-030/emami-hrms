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
import { styled } from '@mui/material/styles';

import Loader from '@/components/loder'
import DynamicDatePicker from '@/components/date-picker/datePicker'


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const today = dayjs(); // Current date
const minDate = today.format('YYYY-MM-DD'); // Today


const lastWorkingDayFinder = (noticePriod) => {
    const today = dayjs();
    const ninetyDaysLater = today.add(noticePriod, 'day');

    return ninetyDaysLater.format('DD-MM-YYYY');
}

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


const ResignForm = ({ applicantDeteils }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    const initialData = {
        fullName: applicantDeteils.firstname + ' ' + applicantDeteils.lastname,
        employee_id: applicantDeteils.emp_sap_id || '',
        department: applicantDeteils.department || '',
        designation: applicantDeteils.job_title || '',
        lastWorkingDay: lastWorkingDayFinder(applicantDeteils.resignation_days) || '',
        requestReleaseDate: lastWorkingDayFinder(applicantDeteils.resignation_days) || '',
        resignCause: '',
        resign_file: '',
        module_id: 22,
        userBusinessUnitId: token.userBusinessUnitId,
        userFunctionHead: token.userFunctionHead,
        userDepartmentHead: token.userDepartmentHead,
        userSectionHead: token.userSectionHead,

    };

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrormessage, setFromErrorMessage] = useState('');
    const [formSuccessmessage, setFormSuccessMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errormessageform, setErrorMessageForm] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([])

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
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

            const Resignformdata = new FormData();

            Resignformdata.append('resign_file', selectedFile);

            try {

                setErrorMessageForm("");

                const response = await axios.post('/api/self-service/resignation/file-upload', Resignformdata, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    setUploadedFiles(prevFiles => [...prevFiles, response.data.fileName])
                    setFormData(prevData => ({ ...prevData, resign_file: [...prevData.resign_file, response.data.fileName] }))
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
            const response = await axios.post('/api/self-service/resignation/remove-file', { fileName: fileName });

            if (response.status === 200) {
                setUploadedFiles(prevFiles => prevFiles.filter(file => file !== fileName));
                setFormData(prevData => ({
                    ...prevData,
                    resign_file: prevData.resign_file.filter(file => file !== fileName)
                }));
            } else {
                console.error("Error removing file:", response.data.message);
            }
        } catch (error) {
            console.error("Failed to delete file:", error);
        }
    };

    const validateForm = () => {
        const newErrors = {};


        if (!formData.lastWorkingDay.trim()) {
            newErrors.lastWorkingDay = 'Last Working Date is required';
        }

        if (!formData.requestReleaseDate.trim()) {
            newErrors.requestReleaseDate = 'Request Release Date is required';
        }

        if (!formData.resignCause.trim()) {
            newErrors.resignCause = 'Resignation Cause is required';
        }

        // Validate resign_file:
        // It can be an empty string or an empty array, both cases should trigger an error.
        if (
            (typeof formData.resign_file === 'string' && formData.resign_file.trim() === '') ||
            (Array.isArray(formData.resign_file) && formData.resign_file.length === 0)
        ) {
            newErrors.resign_fileE = 'Resignation File is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setFromErrorMessage('')
        setFormSuccessMessage('')

        try {
            const updatedFormData = {
                ...formData,
                requestReleaseDate: dayjs(formData.requestReleaseDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
                lastWorkingDay: dayjs(formData.lastWorkingDay, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            };

            setLoading(true);
            const response = await axios.post('/api/self-service/resignation/save-resignation', updatedFormData);

            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                setFormData(initialData);  // Reset form to initial values
                setErrors({});
                setFromErrorMessage('');
                window.location.reload();
            } else {
                setFromErrorMessage(response.data.error);
            }

        } catch (error) {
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
                                value={formData.employee_id}
                                placeholder='Enter Employee Code'
                                onChange={e => handleFormChange('employee_id', e.target.value)}
                                className='mt-3'
                                error={!!errors.employee_id} // Highlight input if error exists
                                helperText={errors.employee_id} // Display error message below input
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
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working Date {formData.lastWorkingDay}</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.lastWorkingDay}
                                    name='lastWorkingDay'
                                    value={formData.lastWorkingDay || ""}
                                    inputProps={{ readOnly: true, }}
                                    onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                />

                            </Box>

                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Request Release Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.requestReleaseDate}
                                    minDays="0"
                                    maxDays={applicantDeteils.resignation_days || "1"}

                                    //value={formData.requestReleaseDate || ""}
                                    onChange={e => handleFormChange('requestReleaseDate', e.target.value)}

                                    // inputLabelProps={{ shrink: true }}
                                    required
                                />
                            </Box>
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
                        <Grid item xs={12}>
                            <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>Upload Resignation File</Typography>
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
                            {errors.resign_fileE && (
                                <Typography sx={{ color: 'red', fontSize: '0.875rem', marginTop: 1 }}>
                                    {errors.resign_fileE}
                                </Typography>
                            )}
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12} className="flex justify-end align-middle">
                            <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                Save Application
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default ResignForm;
