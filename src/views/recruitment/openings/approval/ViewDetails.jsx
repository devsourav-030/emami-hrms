'use client'


import { useState, useEffect } from 'react';
import * as React from 'react';

import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic';

/* MUI Imports */
import Divider from '@mui/material/Divider'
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
import dayjs from 'dayjs';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});


import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import DynamicDatePicker from '@/components/date-picker/datePicker'
import Approval from '@/components/approvalPermissions/approval'

const RecruitmentForm = ({ applicationDeteils, vacant, department, approvalHistory, approval_id }) => {
    const [loading, setLoading] = useState(false);
    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    // console.log(vacant);

    const token = JSON.parse(window.localStorage.getItem("tokenData"));

    const initialData = {
        inplaceof: applicationDeteils[0].repace_of || '',
        resignationdate:
            applicationDeteils[0].resign_date &&
                applicationDeteils[0].resign_date !== "0000-00-00" &&
                applicationDeteils[0].resign_date !== ""
                ? dayjs(applicationDeteils[0].resign_date).format("DD-MM-YYYY")
                : "",
        lastWorkingDay:
            applicationDeteils[0].last_working_date && applicationDeteils[0].last_working_date !== ""
                ? dayjs(applicationDeteils[0].last_working_date).format("DD-MM-YYYY")
                : "",
        position: applicationDeteils[0].job_title || '',
        vacantForm: applicationDeteils[0].business_unit || '',
        department: applicationDeteils[0].department || '',
        section: applicationDeteils[0].section || '',
        category: applicationDeteils[0].category || 'Managerial',
        recruitmentType: applicationDeteils[0].job_position || 'New',
        justification: applicationDeteils[0].job_justification || '',
        hiringMode: applicationDeteils[0].hiringMode || 'Internal',
        recommender: applicationDeteils[0].recommender || '',
        reqExp: applicationDeteils[0].reqExp || '',
        reqAge: applicationDeteils[0].reqAge || '',
        reqQualification: applicationDeteils[0].reqQualification || '',
        jobDescription: applicationDeteils[0].job_description || '',
        remarks: applicationDeteils[0].job_remarks || '',
        vacancyno: applicationDeteils[0].vacancyno || '',
        no_of_vacancy: applicationDeteils[0].no_of_vacancy || '',
        id: applicationDeteils[0].id,
        permission: '',
        reason: '',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
    };

    const [formData, setFormData] = useState(initialData);
    const [RecruitmentType, setRecruitmentType] = useState('New');
    const [HiringMode, setHiringMode] = useState('Internal');
    const [permission, setPermission] = useState('')
    const [section, setSetsection] = useState([]);
    const [errormessage, setErrorMessage] = useState('');
    const [successMessage, setsuccessMessage] = useState('');
    const [currentTab, setCurrentTab] = React.useState(0);
    const [errors, setErrors] = useState({})

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    useEffect(() => {
        setRecruitmentType(applicationDeteils[0].job_position || 'New');
        setHiringMode(applicationDeteils[0].hiringMode || 'Internal');

        if (applicationDeteils[0].department) {
            fetchSections(applicationDeteils[0].department);
        }

    }, []);  // Empty dependency array to ensure this runs only once on mount

    const fetchSections = async (dept) => {
        //setLoading(true)
        try {
            const response = await axios.post('/api/section-list', { departmentId: dept }) // Ensure get is a promise
            const sections = response.data;


            const formattedSections = sections.map(sec => ({
                label: sec.deptname,
                id: sec.id
            }))

            setSetsection(formattedSections)
        } catch (error) {
            console.error('Error fetching section list:', error)
        } finally {
            setLoading(false)
        }
    }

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


    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 3 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is rejected.'
        }

        if (formData.permission === 5 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is review.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            setsuccessMessage('')
            setErrorMessage('')

            const updatedFormData = {
                ...formData,
                resignationdate:
                    formData.resignationdate === "" || formData.resignationdate === "0000-00-00"
                        ? ""
                        : dayjs(formData.resignationdate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
                lastWorkingDay:
                    formData.lastWorkingDay === ""
                        ? ""
                        : dayjs(formData.lastWorkingDay, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            };


            setLoading(true);
            const response = await axios.post("/api/recruitment/openings/approval/approve-reject", updatedFormData);

            if (response.data.status === 200) {
                setLoading(false);
                setsuccessMessage(response.data.message);
                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);
                setErrorMessage(response.data.message);
            } else {
                setErrorMessage(response.data.message);
            }

        } catch (error) {
            console.log(error);
            setLoading(false);
            setErrorMessage("Unable To Save Data");
        }
    };


    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box sx={{ width: '100%' }} className='my-5 '>
                    <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                        Quarter Alloatment - Approval Status
                    </Typography>
                    <Box className='mt-6'>
                        <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                    </Box>
                </Box>
                <Divider variant='middle' className='my-8' />
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    Manpower Requisition
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <div style={{ color: "green", textAlign: "center" }}> {successMessage} </div>
                <div style={{ color: "red", textAlign: "center" }}> {errormessage} </div>
                <form className='flex justify-center' onSubmit={handleSubmit}>
                    <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                inputProps={{
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={6}>
                            <TextField
                                fullWidth
                                label='Vacancy Ref. No.'
                                value={formData.vacancyno}
                                placeholder='Vacancy Ref. No.'
                                onChange={e => handleFormChange('vacancyno', e.target.value)}
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                onChange={(event, newValue) => handleFormChange('section', newValue?.id || '')}
                                value={section.find((section) => section.id === formData.section) || null}
                                renderInput={(params) => <TextField {...params} label="Section" />}
                                className='mt-2'
                            />
                        </Grid>

                        {/* Recruitment Type */}
                        <Grid item xs={12}>
                            <FormControl>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>New Positions / Replacement</FormLabel>
                                <RadioGroup
                                    row
                                    value={RecruitmentType}
                                    onChange={handleRecruitmentType}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                        inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Resignation/Retirement</FormLabel>
                                    <Box className='mt-3'><DynamicDatePicker
                                        defaultValue={formData.resignationdate}
                                        name='resignationdate'
                                        label='Date of Resignation/Retiremen'
                                        inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                        onChange={e => handleFormChange('resignationdate', e.target.value)}
                                        error={!!errors.resignationdate}
                                        helperText={errors.resignationdate}
                                    />
                                    </Box>
                                </Grid>

                                <Grid item xs={12} sm={12} md={6}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working day</FormLabel>
                                    <Box className='mt-3'>
                                        <DynamicDatePicker
                                            defaultValue={formData.lastWorkingDay}
                                            name='lastWorkingDay'
                                            label='Last Working day'
                                            inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                            onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                                            error={!!errors.lastWorkingDay}
                                            helperText={errors.lastWorkingDay}
                                        />
                                    </Box>
                                </Grid>
                            </>
                        ) : (
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Justification (For New Position)</FormLabel>

                                <TinyMceEditor
                                    value={formData.justification} // Editor content
                                    // initialValue={formData.justification}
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
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                        inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                        inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                        inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                />
                            </Grid>
                        )}

                        <Grid item xs={12} sm={12} md={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Job Description</FormLabel>
                            <TinyMceEditor
                                value={formData.jobDescription} // Editor content
                                // initialValue={formData.jobDescription}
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>Remarks</FormLabel>
                            <TinyMceEditor
                                value={formData.remarks} // Editor content
                                //initialValue={formData.remarks}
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
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                onEditorChange={content => handleFormChange('remarks', content)}
                            />
                        </Grid>


                        {/* Submit and Cancel Buttons */}
                        {currentUserApprovalHistory[0]?.is_approved == "1" && (
                            < Approval
                                permission={permission}
                                handlePermissionChange={handlePermissionChange}
                                formData={formData}
                                handleFormChange={handleFormChange}
                                errors={errors}
                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                module_id={currentUserApprovalHistory[0].mid}
                                approvar_user={currentUserApprovalHistory[0].approvar_user}
                                approval_leavel={currentUserApprovalHistory[0].approval_leavel}
                            />
                        )}
                        <Grid item md={12} sm={12} xs={12} >

                            <PermissionTab approvalHistory={approvalHistory} />

                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
}

export default RecruitmentForm;
