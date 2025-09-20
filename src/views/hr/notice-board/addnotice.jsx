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
import DynamicDatePicker from '@/components/date-picker/datePicker';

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

const NoticeBoard = ({ categories, branches }) => {

    const [errormessage, setErrorMessage] = useState('');

    const [successMessage, setSuccessMessage] = useState("");
    const [errormessageform, setErrorMessageForm] = useState('');
    const [formSuccess, setformSuccess] = useState("")


    const [loading, setLoading] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [branch, setBranches] = useState([])
    const [subcategory, setSubcategory] = useState([])


    //const [relativeName, setRelativeName] = useState([])
    const [employeeID, setEmployeeID] = useState()
    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const [errors, setErrors] = useState({})

    const initialData = {
        title: '',
        parrent_id: '',
        post_description: "",
        start_date: '',
        end_date: '',
        employee_id: token.username,
        type: 'P',
        branch: [], // Ensure branch is initialized as an array
        isActive: '1',
        noticeFile: '',
    };

   

    const fetchSubCategory = async (parentId) => {
        try {
            const response = await axios.post('/api/hr/notice-board/categories/get-child-category', { id: parentId });
            const mappedData = Array.isArray(response.data)
                ? response.data.map(item => ({
                    id: item.nid,
                    label: item.title,
                }))
                : [];

            setSubcategory(mappedData);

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
                const response = await axios.post('/api/hr/notice-board/upload-file', Noticeformdata, {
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

    const handleBranchChange = (e, branchId) => {
        if (e.target.checked) {
            // If checked, add the branchId to the branch array
            setFormData(prevData => ({
                ...prevData,
                branch: [...prevData.branch, branchId],
            }));
            
        } else {
            // If unchecked, remove the branchId from the branch array
            setFormData(prevData => ({
                ...prevData,
                branch: prevData.branch.filter(id => id !== branchId),
            }));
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

        // Validate branch selection
        if (!formData.branch || formData.branch.length === 0) {
            newErrors.branch = 'At least one branch must be selected.';
        }

        // Validate start date
        if (!formData.start_date) {
            newErrors.start_date = 'Start date is required.';
        }

        // Validate end date
        if (!formData.end_date) {
            newErrors.end_date = 'End date is required.';
        } else if (dayjs(formData.end_date).isBefore(dayjs(formData.start_date))) {
            newErrors.end_date = 'End date cannot be before start date.';
        }

        // Validate post description
        // if (!formData.post_description?.trim()) {
        //     newErrors.post_description = 'Description is required.';
        // }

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
            parrent_id: formData.sub_category_id.length==0 ? formData.category_id : formData.sub_category_id,
            start_date: dayjs(formData.start_date, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            end_date: dayjs(formData.end_date, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            branch: formData.branch.join(','),            
            //type:   formData.sub_category_id.length==0 ? 'C' : 'P',  
        };

        //console.log('Selected branches:', formData.branch); // Debugging selected branches

        //const formDataToSend = prepareFormData();

        // Debugging FormData content
        // for (let pair of formDataToSend.entries()) {
        //     console.log(pair[0] + ': ' + pair[1]);
        // }

        
        
        try {
            const response = await axios.post("/api/hr/notice-board/save", updatedFormData);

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
            const response = await axios.post('/api/hr/notice-board/remove-file', { fileName: fileName });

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
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Add Notice</Typography>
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
                        <Grid item md={8} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }} >Notice For</FormLabel>
                            <Box className='flex flex-wrap items-center justify-start mt-3'>
                                {branches.map((branch, index) => (
                                    //<FormControlLabel control={<Checkbox />} label={branch.label}  value={formData.branch} />
                                    <FormControlLabel
                                        control={<Checkbox
                                            checked={formData.branch.includes(branch.id)}
                                            onChange={(e) => handleBranchChange(e, branch.id)}

                                        />}
                                        label={branch.label}
                                        value={branch.id}
                                    />
                                ))}
                            </Box>
                            {/* Validation Error Message */}
                            {errors.branch && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.branch}
                                </Typography>
                            )}
                        </Grid>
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
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Start Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.start_date}
                                    label='Start Date'
                                    name='start_date'
                                    value={formData.start_date || ''}
                                    inputProps={{ required: true }}
                                    onChange={e => handleFormChange('start_date', e.target.value)}
                                    minDays={0}
                                    InputLabel={{
                                        shrink: true,
                                    }}
                                />
                            </Box>
                            {/* Validation Error Message */}
                            {errors.start_date && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.start_date}
                                </Typography>
                            )}
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>End Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.end_date}
                                    label='End Date'
                                    name='end_date'
                                    value={formData.end_date || ''}
                                    inputProps={{ required: true }}
                                    onChange={e => handleFormChange('end_date', e.target.value)}
                                    minDays={0}
                                    InputLabel={{
                                        shrink: true,
                                    }}
                                />
                            </Box>
                            {/* Validation Error Message */}
                            {errors.end_date && (
                                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                                    {errors.end_date}
                                </Typography>
                            )}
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

                    </Box>
                </form>
            </Box>
        </Box>
    )
}

export default NoticeBoard
