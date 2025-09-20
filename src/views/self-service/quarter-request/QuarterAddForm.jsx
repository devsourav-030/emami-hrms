'use client'

// React Imports
import { useState, useEffect, useRef } from 'react';
import * as React from 'react';

import { useRouter } from 'next/navigation';

/* MUI Imports */
import dynamic from 'next/dynamic';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';

import InputAdornment from '@mui/material/InputAdornment'


/* Internal Component Imports */
import { data } from 'autoprefixer';

import Link from '@components/Link';

import Loader from '@/components/loder';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const QuarterRequestPage = () => {
    const token = JSON.parse(window.localStorage.getItem("tokenData"));
    const [userFullName, setuserFullName] = useState('');
    const [userEmployeeCode, setuserEmployeeCode] = useState('');
    const [errormessage, setErrorMessage] = useState('');
    const [successmessage, setSuccessMessage] = useState("");
    const [error, setError] = useState(false);
    const [username, setUsername] = useState("")
    const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
    const [department, setDepartment] = useState([]);
    const [email, setemail] = useState("")
    const [mobilenumber, setMobilenumber] = useState("")
    const [designation, setDesignation] = useState("")
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({})

    const initialData = {
        concernDetails: '',
        present_address: token.userPresentAddress,
        permanent_address: token.userPermanentAddress,
    }

    const [formData, setFormData] = useState(initialData);


    useEffect(() => {
        setuserFullName(
            `${token.userprefix} ${token.userfirstname} ${token.userlastname}`
        );
        setUsername(token.username);
        setuserBusinessUnitId(token.userBusinessUnitId);
        setemail(token.userEmail);
        setDepartment(token.userDepartment);
        setMobilenumber(token.userMobile);
        setDesignation(token.userJobTitle);
    }, []);




    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
        setErrors({ ...errors, [field]: '' })
    }


    const validateForm = () => {
        const newErrors = {}

        if (!formData.concernDetails && !formData.concernDetails.trim()) {
            newErrors.concernDetails = 'Description of Requirment required.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return
        formData.employee_id = username;
        formData.module_id = 20;
        formData.userBusinessUnitId = token.userBusinessUnitId;
        formData.userFunctionHead = token.userFunctionHead;
        formData.userDepartmentHead = token.userDepartmentHead;
        formData.userSectionHead = token.userSectionHead;

        // console.log(formData);

        // return;

        try {
            setLoading(true);
            const response = await axios.post("/api/self-service/quarter-request/save", formData);

            setSuccessMessage('')
            setErrorMessage('')

            if (response.data.status === 200) {
                setLoading(false);

                setSuccessMessage(response.data.message);
                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);

                // router.push(`/self-service/sparsh/add`);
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
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}> Quarter Alloatment Request
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
                <div style={{ color: "green", textAlign: "center" }}>{successmessage}</div>

                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name of the Employee</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={userFullName}
                                placeholder='Enter Name'
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}

                                //inputProps={{ readOnly: true }}
                                required
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Code</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={username}
                                placeholder='Enter Employee Code'
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-3-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                inputProps={{ readOnly: true }}
                                required
                            />
                        </Grid>
                        {/* Department and Section */}
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={department}
                                placeholder='Department'

                                //onChange={e => handleFormChange('contractorname', e.target.value)}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-user-community-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>



                        {/* Designation and Contact Details */}
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={designation}
                                placeholder='Enter Designation'

                                //onChange={e => handleFormChange('designation', e.target.value)}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-briefcase-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mobile Number</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                type='number'
                                variant="outlined"
                                value={mobilenumber}

                                //helperText={error ? "Please enter a 10-digit phone number" : ""}
                                //error={error}
                                placeholder='Enter Mobile Number'

                                //onChange={e => handleFormChange('mobileNumber', e.target.value)}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-phone-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>

                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Email Address</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={email}
                                placeholder='Enter Email Address'
                                helperText={error ? "Please enter a valid email address" : ""}
                                error={error}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-mail-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Permenet Address</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                value={token.userPresentAddress}
                                multiline={true}
                                placeholder='Enter Email Address'
                                helperText={error ? "Please enter a valid email address" : ""}
                                error={error}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-home-4-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>
                        <Grid item md={6} sm={12} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Present Address</FormLabel>
                            <TextField
                                fullWidth
                                autoComplete='off'
                                variant="outlined"
                                multiline={true}
                                value={token.userPermanentAddress}
                                placeholder='Enter Email Address'
                                helperText={error ? "Please enter a valid email address" : ""}
                                error={error}
                                className='mt-3'
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <i className='ri-home-4-line' />
                                        </InputAdornment>
                                    ),
                                    readOnly: true
                                }}
                                required
                            />
                        </Grid>
                        {/* Concern */}

                        {/* Description of Concern */}
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Requirment</FormLabel>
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
                                    onEditorChange={content => handleFormChange('concernDetails', content)}
                                    required
                                    error={!!errors.concernDetails}
                                    helperText={errors.concernDetails}
                                />
                            </Box>
                            {/* Validation Error Message */}
                            {errors.concernDetails && (
                                <Typography color="error" variant="body2" sx={"marginTop: '10px'"}>
                                    {errors.concernDetails}
                                </Typography>
                            )}
                        </Grid>

                        {/* Submit Button */}
                        <Grid item xs={12} className="flex justify-end">
                            <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", marginTop: 2 }}>
                                Submit
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default QuarterRequestPage;
