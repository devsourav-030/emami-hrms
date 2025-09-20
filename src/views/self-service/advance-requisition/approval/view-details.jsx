'use client'

// React Imports
import { useState, useEffect } from 'react';

import Link from 'next/link'

import dynamic from 'next/dynamic';

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';

// MUI Imports
import { FormControl, Select, MenuItem, InputLabel } from '@mui/material';
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';

import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

const AdvancaRequisitionForm = ({ applicationDeteils, approvalHistory, approval_id, advanceTypes }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const initialData = {
        total_bill_amount: applicationDeteils[0].total_bill_amount,
        purpose: applicationDeteils[0].purpose,
        advance_type_id: applicationDeteils[0].advance_type_id,
        advid: applicationDeteils[0].advid,
        installment_no: applicationDeteils[0].installment_no,
        installment_amount: applicationDeteils[0].installment_amount,
        permission: '',
        reason: '',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        user_objection_comment: applicationDeteils[0].user_objection_comment,
    }

    const toWords = new ToWords();
    const router = useRouter();
    const [userFullName, setuserFullName] = useState('');
    const [userJobTitle, setuserJobTitle] = useState('');
    const [UserName, setUserName] = useState('');

    const [errormessage, setErrorMessage] = useState('');
    const [words, setWords] = useState('');
    const [loading, setLoading] = useState(false);
    const [permission, setPermission] = useState('')
    const [department, setdepartment] = useState("")
    const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({})
    const [successmessage, setSuccessMessage] = useState("");

    let AmountLimitationLock = true;
    let LimitAmount = 0;
    const userBasicRate = token.userBasicRate;
    const userBasicRateAccess = token.userBasicRateAccess;

    if (userBasicRateAccess == 'Y') {
        AmountLimitationLock = false;
    } else {
        AmountLimitationLock = true;
        LimitAmount = userBasicRate * 3;
    }

    useEffect(() => {

        setuserBusinessUnitId(token.userBusinessUnitId);
        setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
        setuserJobTitle(token.userJobTitle);
        setUserName(token.username);
        setdepartment(token.userDepartment)
    }, [])

    useEffect(() => {
        const { total_bill_amount, installment_no, advance_type_id } = formData;

        if (advance_type_id != '6' && installment_no) {
            const calculated = Number(total_bill_amount) / Number(installment_no);
            const formatted = isFinite(calculated) ? calculated.toFixed(2) : '0';

            if (formData.installment_amount !== formatted) {
                setFormData(prev => ({ ...prev, installment_amount: formatted }));
            }
        } else if (formData.installment_amount !== '0') {
            setFormData(prev => ({ ...prev, installment_amount: '0' }));
            setFormData(prev => ({ ...prev, installment_no: '0' }));
        }
    }, [formData.total_bill_amount, formData.installment_no, formData.advance_type_id]);

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const handleFormChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setErrors(prev => ({ ...prev, [field]: '' }));

        if (field === 'total_bill_amount') {
            setWords(toWords.convert(Number(value) || 0));
        }
    };



    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }

        if (formData.permission === 2 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is Approved.'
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
        setSuccessMessage('')
        setErrorMessage('')
        setLoading(true);

        try {

            const response = await axios.post("/api/self-service/advance-requisition/approval/approve-reject", formData);

            if (response.data.status === 200) {
                setLoading(false);
                setSuccessMessage(response.data.message);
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
        <Box className=' m-auto p-4 mt-6'>
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Advance Requisition - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
                <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Advance Requisition</Typography>
            </Box>

            <Divider variant="middle" className='mb-2' />
            <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
            <div style={{ color: "green", textAlign: "center" }}>{successmessage}</div>
            <form onSubmit={handleSubmit} className='px-6'>

                <Grid container spacing={5}>

                    <Grid item md={6} sm={12} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Name'
                            value={`${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname}`}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-user-3-line' />
                                    </InputAdornment>
                                )
                            }}
                            className='mt-3'
                            autoComplete='off'
                        />
                    </Grid>
                    <Grid item md={6} sm={12} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Department'
                            value={applicationDeteils[0].department}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>

                                        <i className='ri-briefcase-line' />
                                    </InputAdornment>
                                )
                            }}
                            className='mt-3'
                            autoComplete='off'
                        />
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} >
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Enter Designation'
                            value={applicationDeteils[0].job_title}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-briefcase-line' />
                                    </InputAdornment>
                                )
                            }}


                            className='mt-3'

                        />

                    </Grid>
                    <Grid item md={6} sm={12} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Empcode</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Empcode'
                            value={applicationDeteils[0].userEmployeeID}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-user-3-line' />
                                    </InputAdornment>
                                )
                            }}
                            className='mt-3'
                            autoComplete='off'
                        />
                    </Grid>
                    <Grid item md={6} sm={12} xs={12} >
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='SAP ID'
                            value={applicationDeteils[0].employee_id}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-briefcase-line' />
                                    </InputAdornment>
                                )
                            }}

                            className='mt-3'
                            autoComplete='off'
                        />

                    </Grid>
                    <Grid item md={6} sm={12} xs={12} >
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Purpose</FormLabel>

                        <FormControl fullWidth className='mt-3'>
                            <InputLabel id='permission-label'>Purpose</InputLabel>
                            <Select
                                value={formData.advance_type_id}
                                label='Purpose'
                                onChange={(e) => {
                                    handleFormChange('advance_type_id', e.target.value);
                                }}
                                InputLabel={{
                                    shrink: true,
                                }}
                                inputProps={{
                                    readOnly: applicationDeteils[0]?.status != 5
                                }}
                                required
                            >
                                <MenuItem key='0' value=''>Select One</MenuItem>

                                {advanceTypes.map((advType, index) => (
                                    <MenuItem key={index} value={advType.id}>{advType.label}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item md={6} sm={12} xs={12} >
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Advance Amount</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Advance Amount'
                            type='Number'
                            value={formData.total_bill_amount}
                            onChange={(e) => {
                                setWords(toWords.convert(Number(e.target.value)));
                                handleFormChange('total_bill_amount', e.target.value);

                                // settotalBillAmount(e.target.value > 0 ? e.target.value : "")
                            }}
                            min={0}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-money-rupee-circle-line' />
                                    </InputAdornment>
                                ),
                                max: AmountLimitationLock ? LimitAmount : undefined,
                                readOnly: applicationDeteils[0]?.status != 5
                            }}
                            error={!!errors.total_bill_amount}
                            helperText={errors.total_bill_amount}
                            className='mt-3'
                            required
                            autoComplete='off'
                        />
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} >
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Advance Amount(In Rupees)</FormLabel>
                        <TextField
                            fullWidth
                            placeholder='Rupees'
                            value={formData.total_bill_amount > 0 ? toWords.convert(Number(formData.total_bill_amount)) : ''}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <i className='ri-money-rupee-circle-line' />
                                    </InputAdornment>
                                ),
                                readOnly: applicationDeteils[0]?.status != 5
                            }} className='mt-3 mb-5'
                            autoComplete="off" />
                    </Grid>
                    {/* Show installments only if purpose id === 6 */}
                    {formData.advance_type_id != '6' && (
                        <>
                            <Grid item md={6} sm={12} xs={12} >
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Number of installments</FormLabel>

                                <FormControl fullWidth className='mt-3'>
                                    <InputLabel id='permission-label'>Installment</InputLabel>
                                    <Select
                                        value={formData.installment_no}
                                        label='Purpose'
                                        onChange={(e) => {
                                            handleFormChange('installment_no', e.target.value);
                                        }}
                                        InputLabel={{
                                            shrink: true,
                                        }}
                                        inputProps={{
                                            readOnly: currentUserApprovalHistory[0].approval_leavel != 2
                                        }}
                                        required
                                    >
                                        <MenuItem key='0' value=''>Select One</MenuItem>

                                        {[...Array(10).keys()].map((num) => (
                                            <MenuItem key={num + 1} value={`${num + 1}`}>
                                                {num + 1}
                                            </MenuItem>
                                        ))}


                                    </Select>
                                    {errors.installment_no && (
                                        <Typography color="error" variant="body2">
                                            {errors.installment_no}
                                        </Typography>
                                    )}
                                </FormControl>
                            </Grid>
                            <Grid item md={6} sm={12} xs={12} >
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Installment Amount</FormLabel>
                                <TextField
                                    fullWidth
                                    placeholder='Installment Amount'
                                    value={formData.installment_amount}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position='start'>
                                                <i className='ri-money-rupee-circle-line' />
                                            </InputAdornment>
                                        ),
                                        readOnly: applicationDeteils[0]?.status != 5
                                    }}

                                    className='mt-3'
                                    autoComplete='off'
                                />

                            </Grid>
                        </>
                    )}

                    <Grid item xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>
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
                                onEditorChange={content => handleFormChange('purpose', content)}
                                required
                                error={!!errors.purpose}
                                helperText={errors.purpose}
                                value={formData.purpose}
                            />
                        </Box>
                        {/* Validation Error Message */}
                        {errors.purpose && (
                            <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                                {errors.purpose}
                            </Typography>
                        )}
                    </Grid>
                    {applicationDeteils[0]?.user_objection_comment && (
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Requester comment against review</FormLabel>
                            <Box className='mt-2'>
                                <TextField
                                    fullWidth
                                    placeholder='Comment'
                                    value={formData.user_objection_comment}
                                    multiline={true}
                                    InputProps={{
                                        readOnly: applicationDeteils[0]?.status != 5

                                    }}
                                    rows={4}
                                    className='mt-3'
                                    autoComplete='off'
                                />
                            </Box>
                        </Grid>
                    )}

                </Grid>
                {/* <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div> */}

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
            </form>
        </Box >
    )
}

export default AdvancaRequisitionForm
