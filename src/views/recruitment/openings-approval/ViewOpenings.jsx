'use client'

// React Imports
import { useState, useEffect } from 'react';
import * as React from 'react';

import dynamic from 'next/dynamic';

/* MUI Imports */
import { useRouter } from 'next/navigation'

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';
import InputAdornment from '@mui/material/InputAdornment'
import { InputLabel, MenuItem, Select, Divider } from '@mui/material';

import StepperComponent from '@components/stepper/stepper'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});


/* Internal Component Imports */
import Link from '@components/Link';
import Loader from '@components/loder'

const RecruitmentForm = ({ openingID }) => {
  
    const router = useRouter();


    const initialData = {
        inplaceof: '',
        resignationdate: '',
        lastWorkingDay: '',
        position: '',
        vacantForm: '',
        department: '',
        section: '',
        category: 'Managerial',
        recruitmentType: 'New',
        justification: '',
        hiringMode: 'Internal',
        recommender: '',
        reqExp: '',
        reqAge: '',
        reqQualification: '',
        jobDescription: '',
        remarks: '',
        reqQualification: '',
        no_of_vacancy: '',
        plant_head_comment: '',
        plant_head_user: 0,
        accesser: '',
        permission: '0',
        reason: ''
    };

    const [formData, setFormData] = useState(initialData);
    const [RecruitmentType, setRecruitmentType] = useState('New');
    const [HiringMode, setHiringMode] = useState('Internal');
    const [vacant, setVacant] = useState([]);
    const [department, setDepartment] = useState([]);
    const [section, setSetsection] = useState([]);
    const [errormessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [accesserType, setAccesserType] = useState('');
    const [accesser, setAccesser] = useState([]);
    const [vacacyFrom, setvacacyFrom] = useState('');
    const [permission, setPermission] = useState(0);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const fetchOpeningData = async () => {
            try {
                const response = await axios.post('/api/recruitment/openings-approval/get-opening-by-id', { id: openingID });
                const openingData = response.data[0];

                setFormData({
                    inplaceof: openingData.repace_of || '',
                    resignationdate: openingData.resign_date || '',
                    lastWorkingDay: openingData.last_working_date || '',
                    position: openingData.job_title || '',
                    vacantForm: openingData.business_unit || '',
                    department: openingData.department || '',
                    section: openingData.section || '',
                    category: openingData.category || 'Managerial',
                    recruitmentType: openingData.job_position || 'New',
                    justification: openingData.job_justification || '',
                    hiringMode: openingData.hiringMode || 'Internal',
                    recommender: openingData.recommender || '',
                    reqExp: openingData.reqExp || '',
                    reqAge: openingData.reqAge || '',
                    reqQualification: openingData.reqQualification || '',
                    jobDescription: openingData.job_description || '',
                    remarks: openingData.job_remarks || '',
                    vacancyno: openingData.vacancyno || '',
                    no_of_vacancy: openingData.no_of_vacancy || '',
                    report_user_approve: openingData.report_user_approve || 0,
                    dept_user_approve: openingData.dept_user_approve || 0,
                    plant_head_approve: openingData.plant_head_approve || 0,
                    branch_hr_approve: openingData.branch_hr_approve || 0,
                    hr_approve: openingData.hr_approve || 0,
                    created_by: openingData.created_by || '',
                });
                setvacacyFrom(openingData.business_unit || '');
                setRecruitmentType(openingData.job_position || 'New');
                setHiringMode(openingData.hiringMode || 'Internal');

                // setplant_head_approved_user(openingData.plant_head_approved_user || 0);

                if (openingData.department) {
                    fetchSections(openingData.department);
                }
            } catch (error) {
                console.error('Error fetching opening data:', error);
                setErrorMessage('Unable to fetch opening data');
            } finally {
                setLoading(false); // Set loading to false after data fetch
            }
        };

        fetchOpeningData();
    }, [openingID]);

    useEffect(() => {
        // Fetch branch data from API
        const fetchVacantBranches = async () => {
            try {
                const response = await axios.get('/api/branch-list'); // Adjust the API URL as needed
                const branches = response.data;

                // Map the response to the format expected by Autocomplete (label: 'Branch Name')
                const formattedBranches = branches.map(branch => ({
                    label: branch.bunit_name,
                    id: branch.bid
                }));

                setVacant(formattedBranches);  // Set the response to the `vacant` state
            } catch (error) {
                console.error('Error fetching branch list:', error);
            }
        };


        // Fetch Department data from API
        const fetchDepartments = async () => {
            try {
                const response = await axios.get('/api/department-list'); // Adjust the API URL as needed
                const departments = response.data;


                // Map the response to the format expected by Autocomplete (label: 'Branch Name')
                const formattedDepartments = departments.map(department => ({
                    label: department.deptname,
                    id: department.id
                }));

                setDepartment(formattedDepartments);  // Set the response to the `vacant` state
            } catch (error) {
                console.error('Error fetching Department list:', error);
            }
        };


        fetchVacantBranches();
        fetchDepartments();

        //fetchSections();
    }, []);  // Empty dependency array to ensure this runs only once on mount

    useEffect(() => {
        const fetchAccesser = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData');
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const branchHr = parsedData.userHrBranchHead;
                const hrHead = parsedData.userHrHead;

                const plantHeadUser = parsedData.userPlantHead;

                let userIDs = null;

                // Logic to decide userIDs
                if (vacacyFrom === 2) {
                    if (username === plantHeadUser) {
                        userIDs = branchHr;
                        setAccesserType('PH');
                    } else if (username !== hrHead && username !== branchHr && username !== plantHeadUser) {
                        userIDs = plantHeadUser;
                        setAccesserType('RU');
                    } else if (username === branchHr) {
                        userIDs = hrHead;
                        setAccesserType('BHR');
                    }
                } else {
                    if (username !== hrHead && username !== branchHr) {
                        userIDs = branchHr;
                        setAccesserType('RU');
                    } else if (username === branchHr) {
                        userIDs = hrHead;
                        setAccesserType('BHR');
                    }
                }

                // Skip API call if username matches hrHead
                if (!userIDs) {
                    setAccesser([]);
                    setLoading(false);
                    setAccesserType('HR');

                    return;
                }

                const response = await axios.post('/api/hr/employee/get-super-accesser', { userIDs: userIDs });

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.emp_sap_id,
                        label: item.firstname + ' ' + item.lastname + ' (' + item.emp_sap_id + ')',
                    }))
                    : [];

                setAccesser(mappedData);

            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAccesser();
    }, [vacacyFrom]);

    const fetchSections = async (dept) => {
        //setLoading(true)
        try {
            const response = await axios.post('/api/section-list', { departmentId: dept }) // Ensure get is a promise
            const sections = response.data


            // Map the response to the format expected by Autocomplete
            const formattedSections = sections.map(sec => ({
                label: sec.deptname,
                id: sec.id
            }))

            setSetsection(formattedSections) // Assuming setSetsection is a state setter
        } catch (error) {
            console.error('Error fetching section list:', error)
        } finally {
            setLoading(false)
        }
    };

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleRecruitmentType = (event) => {
        setRecruitmentType(event.target.value);
        handleFormChange('recruitmentType', event.target.value);
    };

    const handleHiringMode = (event) => {
        setHiringMode(event.target.value);
        handleFormChange('hiringMode', event.target.value);
    };

    const handlePermissionChange = (event) => {
        const SelectedPermission = event.target.value;

        setPermission(SelectedPermission);
        setFormData({ ...formData, permission: SelectedPermission });

    };

    const formatDate = (dateString) => {


        if (!dateString) return ''; // Return an empty string if no date is provided
        const date = new Date(dateString);

        // Get the UTC year, month, and day
        const year = date.getUTCFullYear();
        const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const day = String(date.getUTCDate()).padStart(2, '0');


        return `${year}-${month}-${day}`; // Return in YYYY-MM-DD format
    };

    const validateForm = () => {
        const newErrors = {};

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.';
        }

        // Conditional validation
        if (formData.permission === 1 && !formData.accesser) { // Approved
            newErrors.accesser = 'Accesser is required when permission is approved.';
        }

        if (formData.permission === 2 && !formData.reason.trim()) { // Rejected
            newErrors.reason = 'Reason is required when permission is rejected.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        const tokenData = localStorage.getItem('tokenData')
        const parsedData = JSON.parse(tokenData)

        const updatedFormData = {
            ...formData,
            loginUser: parsedData.username,
            opening_id: openingID,
            permission: permission,
            accesserType: accesserType
        }

        try {
            if (accesserType === 'RU' || accesserType === 'PH' || accesserType === 'BHR') {
                if (!validateForm()) return
            }

            const response = await axios.post('/api/recruitment/openings-approval/aprove-reject', updatedFormData)

            window.location.reload();
        } catch (error) {
            console.log(error)
            setErrorMessage('Unable To Save Data')
        }
    }


    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    let steps = []
    let validationRules = []

    if (formData.business_unit == 2) {
        steps = ['Manpower Requisition Sent', 'Report User Approval', 'Plant Head Approval', 'Branch HR Approval', 'HR Approval']
        validationRules = [1, formData.report_user_approve, formData.plant_head_approve, formData.branch_hr_approve, formData.hr_approve]
    } else {
        steps = ['Manpower Requisition Sent', 'Report User Approval', 'Branch HR Approval', 'HR Approval']
        validationRules = [1, formData.report_user_approve, formData.branch_hr_approve, formData.hr_approve] // Step 2 is invalid (for example)
    }

    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box sx={{ width: '100%' }} className='mt-5 mb-10 '>
                    <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                        Approval Status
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
                <Divider variant="middle" component="div" className='mt-5 mb-5' />
                <Box className='mt-10 mb-5'>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                        View Manpower Requisition Form
                    </Typography>
                </Box>

                {/* Form Section */}
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='mt-3'>
                        {/* Position and Vacant Form */}
                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Position</FormLabel>
                            <TextField
                                fullWidth
                                label=""
                                variant="outlined"
                                value={formData.position}
                                placeholder='Enter Position'
                                onChange={e => handleFormChange('position', e.target.value)}
                                className='mt-3'
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vacant From</FormLabel>
                            <Autocomplete
                                disableCloseOnSelect
                                id="combo-box-demo"
                                options={vacant}
                                getOptionLabel={(option) => option.label}
                                onChange={(event, newValue) => handleFormChange('vacantForm', newValue?.id || '')}
                                value={vacant.find((vacant) => vacant.id === formData.vacantForm) || null}
                                renderInput={(params) => <TextField {...params} label="Vacant From" />}
                                className='mt-2'
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={6}>
                            <TextField
                                fullWidth
                                label='Vacancy Ref. No.'
                                value={formData.vacancyno}
                                placeholder='Vacancy Ref. No.'
                                onChange={e => handleFormChange('vacancyno', e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={6}>
                            <TextField
                                fullWidth
                                required
                                label='Total Vacency'
                                value={formData.no_of_vacancy}
                                placeholder='Total Vacency'
                                onChange={e => handleFormChange('no_of_vacancy', e.target.value)}
                            />
                        </Grid>

                        {/* Category Selection */}
                        <Grid item xs={12}>
                            <FormControl>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>
                                <RadioGroup
                                    row
                                    value={formData.category}
                                    onChange={e => handleFormChange('category', e.target.value)}
                                >
                                    <FormControlLabel value="Managerial" control={<Radio />} label="Managerial" />
                                    <FormControlLabel value="Officer/Staff" control={<Radio />} label="Officer/Staff" />
                                    <FormControlLabel value="Workmen" control={<Radio />} label="Workmen" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>

                        {/* Department and Section */}
                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>

                            <Autocomplete
                                disableCloseOnSelect
                                id="combo-box-demo"
                                options={department}
                                getOptionLabel={(option) => option.label}
                                onChange={(event, newValue) => {
                                    handleFormChange('department', newValue?.id || '');

                                    if (newValue) {
                                        fetchSections(newValue.id);
                                    }
                                }}
                                value={department.find((department) => department.id === formData.department) || null} // Preselect department
                                renderInput={(params) => <TextField {...params} label="Department" />}
                                className='mt-2'
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Section</FormLabel>
                            <Autocomplete
                                disableCloseOnSelect
                                id="combo-box-demo"
                                options={section}
                                getOptionLabel={(option) => option.label}
                                onChange={(event, newValue) => handleFormChange('section', newValue?.id || '')}
                                value={section.find((section) => section.id === formData.section) || null}
                                renderInput={(params) => <TextField {...params} label="Section" />}
                                className='mt-2'
                            />
                        </Grid>


                        <Grid item xs={12}>
                            <FormControl>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>New Positions / Replacement</FormLabel>
                                <RadioGroup
                                    row
                                    value={RecruitmentType}
                                    onChange={handleRecruitmentType}
                                >
                                    <FormControlLabel value="New" control={<Radio />} label="New Positions" />
                                    <FormControlLabel value="Replacement" control={<Radio />} label="Replacement" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>


                        {RecruitmentType === 'Replacement' ? (
                            <>

                                <Grid item xs={12} sm={12} md={12}>
                                    <TextField
                                        fullWidth
                                        label='In Place Of'
                                        value={formData.inplaceof}
                                        placeholder='In Place Of'
                                        onChange={e => handleFormChange('inplaceof', e.target.value)}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Resignation/Retirement</FormLabel>
                                    <TextField
                                        fullWidth
                                        label=''
                                        value={formatDate(formData.resignationdate) || ''}
                                        placeholder='Date of Resignation/Retirement'
                                        onChange={e => handleFormChange('resignationdate', e.target.value)}
                                        type="date"
                                        className='mt-3'
                                    />


                                </Grid>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working day</FormLabel>
                                    <TextField
                                        fullWidth
                                        label=''
                                        value={formatDate(formData.lastWorkingDay)}
                                        type='date'
                                        onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                        className='mt-3'
                                    />
                                </Grid>
                            </>
                        ) : (
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Justification (For New Position)</FormLabel>
                                <TinyMceEditor
                                    value={formData.justification} // Editor content
                                    initialValue={formData.justification}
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
                                    onEditorChange={content => handleFormChange('justification', content)}
                                />
                            </Grid>
                        )}

                        <Grid item xs={12}>
                            <FormControl>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode Of Hiring</FormLabel>
                                <RadioGroup
                                    row
                                    value={HiringMode}
                                    onChange={handleHiringMode}
                                >
                                    <FormControlLabel value="Internal" control={<Radio />} label="Internal" />
                                    <FormControlLabel value="External" control={<Radio />} label="External" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>

                        {/* External Info*/}
                        {HiringMode === 'External' ? (
                            <>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Experience Required (For External Hiring)</FormLabel>
                                    <TextField
                                        fullWidth
                                        label=''
                                        value={formData.reqExp}
                                        placeholder='Experience'
                                        onChange={e => handleFormChange('reqExp', e.target.value)}
                                        className='mt-3'
                                    />
                                </Grid>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Age (For External Hiring)</FormLabel>
                                    <TextField
                                        fullWidth
                                        label=''
                                        value={formData.reqAge}
                                        placeholder='Age'
                                        onChange={e => handleFormChange('reqAge', e.target.value)}
                                        className='mt-3'
                                    />
                                </Grid>

                                <Grid item xs={12} sm={12} md={12}>
                                    <TextField
                                        fullWidth
                                        label='Qualification'
                                        value={formData.reqQualification}
                                        placeholder=' Qualification'
                                        onChange={e => handleFormChange('reqQualification', e.target.value)}
                                        rows={4}
                                        multiline
                                    />
                                </Grid>

                            </>
                        ) : (
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label='Name Of Person Recommended (In Case Of Internal Hiring)'
                                    value={formData.recommender}
                                    placeholder='Name Of Person Recommended (In Case Of Internal Hiring)'
                                    onChange={e => handleFormChange('recommender', e.target.value)}
                                />
                            </Grid>
                        )}

                        <Grid item xs={12} sm={12} md={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Job Description</FormLabel>
                            <TinyMceEditor
                                value={formData.jobDescription} // Editor content
                                initialValue={formData.jobDescription}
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
                                onEditorChange={content => handleFormChange('jobDescription', content)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Remarks</FormLabel>
                            <TinyMceEditor
                                value={formData.remarks} // Editor content
                                initialValue={formData.remarks}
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
                                onEditorChange={content => handleFormChange('remarks', content)}
                            />
                        </Grid>
                        <Grid container spacing={2} className='p-6 border rounded m-5'>
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }} className='mb-3 '>Permission Status</FormLabel>
                                <FormControl fullWidth className='mt-3'>
                                    <InputLabel id="permission-label">Permission Status</InputLabel>
                                    <Select
                                        labelId="permission-label"
                                        id="demo-simple-select"
                                        value={formData.permission}
                                        label="Permission Status"
                                        onChange={handlePermissionChange}
                                        required
                                    >
                                        <MenuItem value={1}>Approved</MenuItem>
                                        <MenuItem value={2}>Rejected</MenuItem>
                                    </Select>
                                </FormControl>

                               
                                {(permission === 1 && (accesserType === 'RU' || accesserType === 'BHR' || accesserType === 'PH')) && (
                                    <>
                                        <Autocomplete
                                            required
                                            disableCloseOnSelect
                                            id="combo-box-demo"
                                            options={accesser}
                                            getOptionLabel={(option) => option.label}
                                            error={!!errors.accesser} // Highlight input if error exists
                                            helperText={errors.accesser}
                                            onChange={(event, newValue) => handleFormChange('accesser', newValue?.id || '')}
                                            value={accesser.find((accesser) => accesser.id === formData.accesser) || null}
                                            renderInput={(params) => <TextField {...params} label="Request foroward to" error={!!errors.accesser}
                                                helperText={errors.accesser} />}
                                            className='mt-5'
                                        />
                                        <TextField
                                            id="outlined-basic"
                                            label="User Comment"
                                            variant="outlined"
                                            value={formData.reason}
                                            onChange={e => handleFormChange('reason', e.target.value)}
                                            fullWidth
                                            className='mt-5'
                                            multiline
                                            rows={4}
                                            error={!!errors.reason}
                                            helperText={errors.reason}
                                        />
                                    </>
                                )}
                                {(permission === 2 && (accesserType === 'RU' || accesserType === 'BHR' || accesserType === 'PH')) && (

                                    <TextField
                                        id="outlined-basic"
                                        label="User Comment"
                                        variant="outlined"
                                        value={formData.reason}
                                        onChange={e => handleFormChange('reason', e.target.value)}
                                        fullWidth
                                        className='mt-5'
                                        multiline
                                        rows={4}
                                        error={!!errors.reason}
                                        helperText={errors.reason}
                                    />

                                )}



                            </Grid>
                        </Grid>


                        <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
                            <Button variant='contained' type='submit'>
                                Update
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
}

export default RecruitmentForm;
