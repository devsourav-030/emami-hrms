'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';


import dynamic from 'next/dynamic';

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel, Autocomplete, FormControl, MenuItem, InputLabel, Select, Checkbox, FormControlLabel, RadioGroup, Radio } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs'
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

const KnowledgeCentre = ({ categories }) => {

    const [errormessage, setErrorMessage] = useState('');

    const [successMessage, setSuccessMessage] = useState("");
    const [errormessageform, setErrorMessageForm] = useState('');
    const [formSuccess, setformSuccess] = useState("")


    const [loading, setLoading] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [currentPcat, setcurrentPcat] = useState(0)
    const [subcategory, setSubcategory] = useState([])


    //const [relativeName, setRelativeName] = useState([])
    const [employeeID, setEmployeeID] = useState()
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [errors, setErrors] = useState({})

    const initialData = {
        title: '',
        parrent_id: '',
        post_description: "",
        site_url: '',
        employee_id: token.username,
        type: 'P',
        isActive: '1',
        noticeFile: '',
    };



    const fetchSubCategory = async (parentId) => {
        try {
            const response = await axios.post('/api/hr/knowledge-centre/categories/get-child-category', { id: parentId });

            // const mappedData = Array.isArray(response.data)
            //     ? response.data.rows.map(item => ({
            //         id: item.knid,
            //         label: item.title,
            //     }))
            //     : [];
           const mappedData = Array.isArray(response.data.rows)
                               ? response.data.rows.map(item => ({
                                   id: item.knid,
                                    label: item.title,
                               }))
                               : []

            setSubcategory(mappedData);
            console.log('addkc', mappedData);
        } catch (error) {
            console.error('Error fetching subcategory:', error);
        }
    };

    const handleCategoryChange = (categoryId) => {
        // Reset sub_category_id to an empty array when category_id changes
        setFormData(prevData => ({
            ...prevData,
            category_id: categoryId,
            sub_category_id: []
        }));
        setcurrentPcat(categoryId);

        // Fetch subcategories for the new category
        fetchSubCategory(categoryId);

    };

    const [formData, setFormData] = useState(initialData);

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

            if (fileSizeInMB > 10) {
                setErrorMessageForm('File size exceeds 10 MB');

                return;

                // return;
            }

            const Noticeformdata = new FormData();

            Noticeformdata.append('noticeFile', selectedFile);

            try {
                // Send file to the API
                //setLoading(true);
                setErrorMessageForm("");


                //console.log('notice Data', Noticeformdata)
                const response = await axios.post('/api/hr/knowledge-centre/upload-file', Noticeformdata, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    setUploadedFiles(prevFiles => [...prevFiles, response.data.fileName])
                    setFormData(prevData => ({ ...prevData, noticeFile: [...prevData.noticeFile, response.data.fileName] }))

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

        if (!formData.category_id) {
            newErrors.category_id = 'Category is required.';
        }


        // Validate purpose field (trimmed and required)
        if (!formData.title?.trim()) {
            newErrors.title = 'Title is required.';
        }

        // Validate subcategory field only if subcategories are fetched
        if (subcategory.length > 0 && !formData.sub_category_id) {
            newErrors.sub_category_id = 'Subcategory is required.';
        }

        if (currentPcat == 1 && !formData.site_url?.trim()) {
            newErrors.site_url = 'External Link is required.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return

        setLoading(true);

        setformSuccess('');
        setErrorMessage('');

        const updatedFormData = {
            ...formData,
            parrent_id: formData.sub_category_id.length == 0 ? formData.category_id : formData.sub_category_id

        };




        try {
            const response = await axios.post("/api/hr/knowledge-centre/save", updatedFormData);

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
                    noticeFile: prevData.noticeFile.filter(file => file !== fileName)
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
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Add Knowledge Centre</Typography>
            </Box>
            <Divider variant="middle" className='mb-4' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div>
                <form onSubmit={handleSubmit} className='px-6'>
                    <Grid container spacing={5}>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>

                            <FormControl fullWidth className='mt-3'>
                                <InputLabel id='permission-label'>Category</InputLabel>
                                <Select
                                    value={formData.category_id}
                                    label='Category'
                                    onChange={(e) => {
                                        const newValue = e.target.value;

                                        handleCategoryChange(newValue);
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
                            {/* Validation Error Message */}
                            {errors.category_id && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.category_id}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Sub Category</FormLabel>

                            <FormControl fullWidth className='mt-3'>
                                <InputLabel id='permission-label'>Sub Category</InputLabel>
                                <Select
                                    value={formData.sub_category_id || ''}
                                    label='Sub Category'
                                    onChange={(e) => handleFormChange('sub_category_id', e.target.value)}
                                    InputLabel={{
                                        shrink: true,
                                    }}

                                >
                                    <MenuItem key='0' value=''>Select One</MenuItem>

                                    {subcategory.map((item, index) => (
                                        <MenuItem key={index} value={item.id}>{item.label}</MenuItem>
                                    ))}
                                </Select>

                            </FormControl>
                            {/* Validation Error Message */}
                            {errors.sub_category_id && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.sub_category_id}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item md={12} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Title</FormLabel>
                            <TextField
                                fullWidth
                                value={formData.title}
                                placeholder='Title'
                                InputProps={{

                                    required: true
                                }}
                                onChange={e => handleFormChange('title', e.target.value)}
                                className='mt-3'
                                required
                                autoComplete='off'

                            //error={!!errors.title}
                            //helperText={errors.title}
                            />
                            {/* Validation Error Message */}
                            {errors.title && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.title}
                                </Typography>
                            )}
                        </Grid>
                        {currentPcat == "1" && (
                            <Grid item md={8} sm={12} xs={12}>

                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>External Link</FormLabel>
                                <TextField
                                    fullWidth
                                    value={formData.site_url}
                                    placeholder='External Link'
                                    InputProps={{
                                        required: false
                                    }}
                                    onChange={e => handleFormChange('site_url', e.target.value)}
                                    className='mt-3'
                                    required
                                    autoComplete='off'
                                />
                                {/* Validation Error Message */}
                                {errors.site_url && (
                                    <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                        {errors.site_url}
                                    </Typography>
                                )}
                            </Grid>
                        )}
                        <Grid item md={4} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Display Status</FormLabel>

                            <FormControl fullWidth className='mt-3' >
                                <RadioGroup
                                    row
                                    aria-labelledby="demo-radio-buttons-group-label"
                                    defaultValue={initialData.isActive}
                                    name="radio-buttons-group"
                                    value={formData.isActive}
                                    onChange={(e) => {
                                        handleFormChange('isActive', e.target.value);
                                    }}

                                >
                                    <FormControlLabel value="1" control={<Radio />} label="Active" />
                                    <FormControlLabel value="0" control={<Radio />} label="Deactive" />
                                </RadioGroup>
                            </FormControl>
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
                                    onEditorChange={content => handleFormChange('post_description', content)}
                                    required
                                    error={!!errors.post_description}
                                    helperText={errors.post_description}
                                />
                            </Box>
                            {/* Validation Error Message */}
                            {errors.post_description && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.post_description}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item xs={12}>
                            <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>Upload Documents</Typography>
                            <Button component='label' variant='contained'>
                                Upload files
                                <VisuallyHiddenInput type='file' onChange={handleFileChange} multiple
                                    accept='application/pdf,image/png,image/jpg,image/jpeg,
            application/vnd.ms-powerpoint,
            application/vnd.openxmlformats-officedocument.presentationml.presentation,
            application/vnd.ms-excel,
            application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,
            application/msword,
            application/vnd.openxmlformats-officedocument.wordprocessingml.document' />
                            </Button>
                            <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file (Max 10 MB)</div>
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

                    </Box>
                </form>
            </Box>
        </Box>
    )
}

export default KnowledgeCentre
