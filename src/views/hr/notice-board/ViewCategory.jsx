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

const NoticeBoardCategory = ({ itemDeteils, categories }) => {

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

    const [uploadedFiles, setUploadedFiles] = useState(
        itemDeteils[0].category_image !== null ? [itemDeteils[0].category_image] : []
    );

    const [patientName, setPatientName] = useState()
    const [relation, setRelation] = useState(0);
    const [employeeID, setEmployeeID] = useState()
    const [relationID, setRelationID] = useState()
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    const initialData = {
        title: itemDeteils[0].title,
        parrent_id: itemDeteils[0].parrent_id,
        category_image: itemDeteils[0].category_image,
        type: 'C',
        nid: itemDeteils[0].nid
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

            if (fileSizeInMB > 1) {
                setErrorMessageForm('File size exceeds 1 MB');
                return;
            }

            // Allow images and PDFs if needed
            if (!selectedFile.type.startsWith('image/') && selectedFile.type !== 'application/pdf') {
                setErrorMessageForm('Only image or PDF files are allowed');
                return;
            }

            const Madicalformdata = new FormData();
            Madicalformdata.append('noticeFile', selectedFile);

            try {
                setErrorMessageForm("");
                setLoading(true);

                const response = await axios.post('/api/hr/notice-board/upload-file', Madicalformdata, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });

                if (response.status === 200) {
                    setUploadedFiles([response.data.fileName]);
                    setFormData(prevData => ({ ...prevData, category_image: response.data.fileName }));
                } else {
                    setErrorMessageForm(response.data.error);
                }
            } catch (error) {
                console.error(error);
                setErrorMessageForm('Unable to upload file');
            } finally {
                setLoading(false);
            }
        }
    };

    const handleRemoveFile = async (fileName) => {
        try {
            const response = await axios.post('/api/hr/notice-board/remove-file', { fileName: fileName,type: 'C' });

            if (response.status === 200) {
                setUploadedFiles([]);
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        formData.employee_id = token.username;


        setLoading(true);

        try {
            const response = await axios.post("/api/hr/notice-board/categories/update", formData);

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

    if (loading) {
        return <Loader />;
    }

    return (
        <Box>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>
                   Notice Board Category
                </Typography>
            </Box>
            <Divider variant="middle" className='mb-2' />
            <Box>
                <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div>
                <form onSubmit={handleSubmit} className='px-6'>
                    <Grid container spacing={5}>
                        <Grid item md={6} sm={12} xs={12} >
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Parrent Category</FormLabel>
                            <FormControl fullWidth className='mt-3'>
                                <InputLabel id='permission-label'>Category</InputLabel>
                                <Select
                                    value={formData.parrent_id}
                                    label='Category'
                                    onChange={(e) => handleFormChange('parrent_id', e.target.value)}
                                    InputLabel={{
                                        shrink: true,
                                    }}
                                    required
                                >
                                    <MenuItem key='0' value='0'>Self Parrent</MenuItem>
                                    {categories.map((category, index) => (
                                        <MenuItem key={index} value={category.id}>
                                            {category.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category Name</FormLabel>
                            <TextField
                                fullWidth
                                value={formData.title}
                                placeholder='Category Name'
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
                                Upload Category Image
                            </Typography>
                            {/* Conditionally render the upload button only when no file has been uploaded */}
                            {uploadedFiles.length === 0 && (
                                <Button component='label' variant='contained'>
                                    Upload Image
                                    <VisuallyHiddenInput
                                        type='file'
                                        onChange={handleFileChange}
                                        accept='application/pdf,image/png,image/jpg,image/jpeg'
                                    />
                                </Button>
                            )}
                            <div className='text-gray-500 mt-3'>
                                Upload only .png, .jpg, .jpeg file (Max 1MB)
                            </div>
                            {uploadedFiles.map((file, index) => {
                                return (file !== '' && file !== null) ? (
                                    <Typography
                                        key={index}
                                        sx={{ color: 'green', mt: 2, display: 'flex', alignItems: 'center' }}
                                    >
                                        {file}
                                        <i
                                            className='ri-close-circle-fill text-red-600 ml-2 cursor-pointer'
                                            style={{ fontSize: '18px' }}
                                            onClick={() => handleRemoveFile(file)}
                                        />
                                    </Typography>
                                ) : (
                                    <Button
                                        key={index}
                                        component='label'
                                        variant='contained'
                                        sx={{ mt: 2 }}
                                    >
                                        Upload Image
                                        <VisuallyHiddenInput
                                            type='file'
                                            onChange={handleFileChange}
                                            accept='application/pdf,image/png,image/jpg,image/jpeg'
                                        />
                                    </Button>
                                );
                            })}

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

export default NoticeBoardCategory
