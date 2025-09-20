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
import { TextField, FormLabel, Autocomplete, FormControl, MenuItem, InputLabel, Select, IconButton } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';
import dayjs from 'dayjs'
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

const EventGallery = ({ itemDeteils, itemFiles }) => {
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

    const [uploadedFiles, setUploadedFiles] = useState(itemFiles.map(file => file.image_name))

    const [categoryImages, setCategoryImages] = useState(
        itemDeteils[0].category_image && itemDeteils[0].category_image.trim() !== ""
            ? [itemDeteils[0].category_image]
            : []
    );




    const [errors, setErrors] = useState({})


    const token = JSON.parse(window.localStorage.getItem('tokenData'));
    const imgPath = `/uploads/event-gallery/${itemDeteils[0].egid}/`;
    const catImgPath = `/uploads/event-gallery/`;

    const initialData = {
        title: itemDeteils[0].title,
        category_image: itemDeteils[0].category_image,
        medical: itemFiles.map(file => file.image_name),
        egid: itemDeteils[0].egid,
    };



    const [formData, setFormData] = useState(initialData);

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });

    };

    const handleCategoryFileChange = async (event) => {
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
                //setLoading(true);
                setErrorMessageForm("");

                const response = await axios.post('/api/hr/event-gallery/upload-file', Madicalformdata, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    //setCategoryImages(prevFiles => [...prevFiles, response.data.fileName])
                    setCategoryImages([response.data.fileName]);
                    setFormData(prevData => ({
                        ...prevData,
                        category_image: response.data.fileName
                    }));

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

            const Madicalformdata = new FormData();

            Madicalformdata.append('medical', selectedFile);
            Madicalformdata.append('egid', itemDeteils[0].egid);

            try {
                // Send file to the API
                //setLoading(true);
                setErrorMessageForm("");

                const response = await axios.post('/api/hr/event-gallery/upload-event-images', Madicalformdata, {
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

    const handleRemoveEventFile = async (fileName) => {
        try {
            const response = await axios.post('/api/hr/event-gallery/remove-event-file', { fileName: fileName, egid: itemDeteils[0].egid });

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

    const validateForm = () => {
        const newErrors = {};

        // Validate purpose field (trimmed and required)
        if (!formData.title?.trim()) {
            newErrors.title = 'Title is required.';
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

        try {
            const response = await axios.post("/api/hr/event-gallery/update", formData);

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

            setErrorMessage("Unable to save data");
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFile = async (fileName) => {
        try {
            const response = await axios.post('/api/hr/event-gallery/remove-file', { fileName: fileName });

            if (response.status === 200) {
                setCategoryImages(prevFiles => prevFiles.filter(file => file !== fileName));
                setFormData(prevData => ({
                    ...prevData,
                    category_image: ''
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
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Edit Event</Typography>
            </Box>
            <Divider variant="middle" className='mb-2' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div>
                <form onSubmit={handleSubmit} className='px-6'>
                    <Grid container spacing={5}>

                        <Grid item md={6} sm={12} xs={12}>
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
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>
                                Title Image
                            </Typography>
                            {/* Conditionally render the upload button only when no file has been uploaded */}
                            {categoryImages.length === 0 && (
                                <Button component='label' variant='contained'>
                                    Upload Image
                                    <VisuallyHiddenInput
                                        type='file'
                                        onChange={handleCategoryFileChange}
                                        accept='image/png,image/jpg,image/jpeg'
                                    />
                                </Button>
                            )}
                            <div className='text-gray-500 mt-3'>
                                Upload only .png, .jpg, .jpeg file (Max 1MB)
                            </div>
                            {categoryImages.map((file, index) => (
                                <Typography
                                    key={index}
                                    sx={{ color: 'green', mt: 2, display: 'flex', alignItems: 'center' }}
                                >
                                    <Box position="relative" sx={{ width: '150px' }} className='shadow-[0px_4px_30px_0px_rgba(31,_38,_135,_0.15)]'>
                                        <img
                                            src={catImgPath + file}
                                            width="100%"
                                            className="rounded"
                                            alt={`Award ${file}`}
                                        />

                                        <IconButton
                                            size="small"
                                            onClick={() => handleRemoveFile(file)}
                                            sx={{ position: 'absolute', top: -12, right: -12 }}
                                            className='bg-red-600 p-1'
                                        >
                                            <i className="ri-close-circle-fill text-sm text-white " />
                                        </IconButton>

                                    </Box>
                                    {/* <img width={'10%'} src={catImgPath + file} ></img> */}
                                    {/* <i
                                        className='ri-close-circle-fill text-red-600 ml-2 cursor-pointer'
                                        style={{ fontSize: '18px' }}
                                        onClick={() => handleRemoveFile(file)}
                                    /> */}
                                </Typography>
                            ))}
                            <Typography sx={{ color: 'red', mt: 2 }}>{errormessageform}</Typography>
                            <Typography sx={{ color: 'green', mt: 2 }}>{successMessage}</Typography>
                        </Grid>

                        <Grid item xs={12}>
                            <Typography sx={{ fontWeight: 600, color: 'black', marginBottom: '10px' }}>Upload Event Image</Typography>
                            <Button component='label' variant='contained'>
                                Upload Event Image
                                <VisuallyHiddenInput type='file' onChange={handleFileChange} multiple accept='image/png,image/jpg,image/jpeg' />
                            </Button>
                            <div className='text-gray-500 mt-3'>Upload only .png, .jpg, .jpeg file (Max 1MB)</div>
                            <Box className="columns-6 gap-2 mt-5">
                                {uploadedFiles.map((file, index) =>
                                    file != '' ? (
                                        <div key={index} className="break-inside-avoid mb-1 relative inline-block w-full">
                                            <img
                                                src={imgPath + file}
                                                className="w-full rounded"
                                                alt={`Award ${file}`}
                                            />

                                            <IconButton
                                                size="small"
                                                onClick={() => handleRemoveEventFile(file)}
                                                className="bg-red-600 p-1 absolute -top-2 -right-2 z-10"
                                            >
                                                <i className="ri-close-circle-fill text-sm text-white" />
                                            </IconButton>
                                        </div>
                                    ) : null
                                )}

                            </Box>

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

export default EventGallery
