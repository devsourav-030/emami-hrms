'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import dynamic from 'next/dynamic';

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

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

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

const MedicalReimbursement = ({ itemDeteils, itemFiles, categories }) => {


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
    const [uploadedFiles, setUploadedFiles] = useState(itemFiles.map(file => file.upload_file_name))

    const [patientName, setPatientName] = useState()
    const [relation, setRelation] = useState(0);
    const [errors, setErrors] = useState({})

    const [employeeID, setEmployeeID] = useState()
    const [relationID, setRelationID] = useState()
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    const initialData = {
        title: itemDeteils[0].title,
        medical: itemFiles.map(file => file.upload_file_name),
        parrent_id: itemDeteils[0].parrent_id,
        post_description: itemDeteils[0].post_description,
        is_active: itemDeteils[0].is_active,
        knid: itemDeteils[0].knid,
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

            if (fileSizeInMB > 1) {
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

                const response = await axios.post('/api/hr/knowledge-centre/upload-file', Madicalformdata, {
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

    const validateForm = () => {
        const newErrors = {};

        // Validate purpose field (trimmed and required)
        if (!formData.title?.trim()) {
            newErrors.title = 'Title is required.';
        }

        if (!formData.post_description?.trim()) {
            newErrors.post_description = 'Post Description is required.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return
        formData.employee_id = UserName;
        setLoading(true);

        try {
            const response = await axios.post("/api/hr/knowledge-centre/update", formData);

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

    const handleRemoveFile = async (fileName) => {
        try {
            const response = await axios.post('/api/hr/knowledge-centre/remove-file', { fileName: fileName });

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
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Knowledge Centre</Typography>
            </Box>
            <Divider variant="middle" className='mb-2' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div>
                <form onSubmit={handleSubmit} className='px-6'>
                    <Grid container spacing={5}>
                        <Grid item md={12} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>

                            <FormControl fullWidth className='mt-3'>
                                <InputLabel id='permission-label'>Category</InputLabel>
                                <Select
                                    value={formData.parrent_id}
                                    label='Category'
                                    onChange={(e) => {
                                        handleFormChange('parrent_id', e.target.value);
                                    }}
                                    InputLabel={{
                                        shrink: true,
                                    }}
                                    required
                                >
                                    <MenuItem key='0' value=''>Select One</MenuItem>

                                    {categories.map((category, index) => (
                                        <MenuItem key={index} value={category.id}>{category.label}</MenuItem>
                                    ))}


                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item md={12} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Title</FormLabel>
                            <TextField
                                fullWidth
                                value={formData.title}
                                placeholder='Title'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    required: true
                                }}
                                onChange={e => handleFormChange('title', e.target.value)}
                                className='mt-3'
                                required
                                autoComplete='off'
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description</FormLabel>
                            <Box className='mt-2'>
                                <TinyMceEditor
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

                                    // onEditorChange={content => setconcernDetails(content)}
                                    value={formData.post_description}
                                    onEditorChange={content => handleFormChange('post_description', content)}
                                    required
                                    error={!!errors.post_description}
                                    helperText={errors.post_description}
                                />
                            </Box>
                            {/* Validation Error Message */}
                            {errors.post_description && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                    {errors.post_description}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item xs={12}>
                            <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>Upload Documents</Typography>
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
                        <Grid item md={12} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Status</FormLabel>

                            <FormControl fullWidth sx={{ marginTop: 3 }}>

                                <Select

                                    // label='Status'
                                    value={formData.is_active}
                                    onChange={e => handleFormChange('is_active', e.target.value)}
                                    required
                                >
                                    <MenuItem value='1'>Active</MenuItem>
                                    <MenuItem value='0'>Inactive</MenuItem>

                                </Select>
                            </FormControl>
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
