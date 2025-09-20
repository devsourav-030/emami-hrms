'use client'

import React, { useEffect, useRef, useState } from 'react';

import { useRouter } from 'next/navigation'

import axios from 'axios';
import {
    Button,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TextField,
    Paper,
    Box,
    Typography,
    Snackbar,
    Select,
    MenuItem,
    IconButton, FormControl, InputLabel, Checkbox, Grid
} from '@mui/material';

const AppraisalTableForm = ({ userDetails,
    apprisalConfigs,
    rattings,
    applicationDetails,
    sectionAData,
    sectionBOneData,
    sectionBTImpData,
    sectionBTStrData,
    sectionCData,
    sectionDData,
    approvalHistory, ApprovalID, oldrattings, nextFy, oneLastFy, towLastFy, threeLastFy }) => {

    let currentUserApprovalHistory = [];

    if (ApprovalID > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid == ApprovalID);
    }

    const [isFinalSubmission, setisFinalSubmission] = useState(false);
    const router = useRouter()

    // useRef to generate incremental IDs
    const idCounter = useRef(1);

    const getNextId = () => {
        const id = idCounter.current;

        idCounter.current += 1;

        return id;
    };



    // Initial state for the entire form using getNextId for each row
    const initialData = {
        sectionA: sectionAData.map(SECA => {
            return {
                id: getNextId(),
                kra: SECA.kra,
                goals: SECA.goals,
                status: SECA.status,
                benchmark: SECA.benchmark,
                weightage: SECA.weightage,
                appraiserRating: SECA.appraiserRating,
                reviewerRating: SECA.reviewerRating,
                appraiserScore: SECA.appraiserScore,
                reviewerScore: SECA.reviewerScore,
            };
        }),
        sectionB1: sectionBOneData.map(B1D => {
            return {
                id: getNextId(),
                contribution: B1D.contribution,
                appraiserComment: B1D.appraiserComment,
            };
        }),

        sectionB2: {
            strengths: sectionBTStrData.map(SB2S => {
                return {
                    id: getNextId(),
                    strength: SB2S.strength,
                    description: SB2S.description,
                };
            }),
            improvements: sectionBTImpData.map(SB2IM => {
                return {
                    id: getNextId(),
                    improvement: SB2IM.improvement,
                    action: SB2IM.action,
                };
            }),

        },
        sectionC: sectionCData.map(SECC => {
            return {
                id: getNextId(),
                kra: SECC.kra,
                goals: SECC.goals,
                weightage: SECC.weightage,
                reference: SECC.reference,
            };
        }),

        remarks: {
            reviewerRemarks: applicationDetails.reviewerRemarks || '',
        },
        appraisalPermissions: {
            salaryCorrection: sectionDData[0]?.salaryCorrection || '',
            promotion: sectionDData[0]?.promotion || '',
            upgradation: sectionDData[0]?.upgradation || '',
            justification: sectionDData[0]?.justification || '',
            preference: sectionDData[0]?.preference,
            rating: sectionDData[0]?.rating || '',

        },
        approval_id: ApprovalID,
        apid: applicationDetails.apid,
        totalReviewerScore: applicationDetails.totalReviewerScore,
        totalAppraiserScore: applicationDetails.totalAppraiserScore,
        finalSubmission: 'N',
    };


    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [isUser, setisUser] = useState(0);
    const [isAppraiser, setisAppraiser] = useState(0);
    const [isReviewer, setisReviewer] = useState(0);
    const [isHr, setisHr] = useState(0);
    const token = JSON.parse(window.localStorage.getItem('tokenData'));


    const [notification, setNotification] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    const calculateTotalScores = () => {
        const totalAppraisalScore = formData.sectionA.reduce((sum, row) => sum + Number(row.appraiserScore || 0), 0);
        const totalReviewerScore = formData.sectionA.reduce((sum, row) => sum + Number(row.reviewerScore || 0), 0);

        return {
            totalAppraisalScore: parseFloat(totalAppraisalScore.toFixed(2)),
            totalReviewerScore: parseFloat(totalReviewerScore.toFixed(2))
        };
    };

    const { totalAppraisalScore, totalReviewerScore } = calculateTotalScores();


    const handelFinalSubmission = (event) => {
        setisFinalSubmission(event.target.checked);

        if (event.target.checked == true) {
            setFormData({ ...formData, ['finalSubmission']: "Y" })
        } else {
            setFormData({ ...formData, ['finalSubmission']: "N" })
        }
    };

    //department_head function_head
    useEffect(() => {
        if (userDetails.one_apprisal_approver == token.username && currentUserApprovalHistory[0]?.approval_leavel == 1) {
            setisAppraiser(1);

        } else if (userDetails.two_apprisal_approver = token.username && currentUserApprovalHistory[0]?.approval_leavel == 2) {
            setisReviewer(1);

        } else if (
            approvalHistory.some(
                (item) => item.approval_leavel === 3 && item.approvar_user == token.username
            )
        ) {
            setisHr(1);
        }
    }, [userDetails, token, approvalHistory])



    const RattingsLabeling = (rattings) => {
        rattings.sort((a, b) => b.rating_id - a.rating_id);

        // Format the output
        const formattedOutput = rattings.map(r => `${r.rating_id} - ${r.rating_name}`).join(', ');


        return formattedOutput;
    }

    const scoreCalculate = (rating, weightage) => {
        if (!rating || !weightage) return '';

        return ((rating * weightage) / 100).toFixed(2);
    };

    const handleArrayFieldChange = (section, id, field, value) => {
        setFormData(prev => {
            const updatedSection = prev[section].map(row => {
                if (row.id === id) {
                    const updatedRow = { ...row, [field]: value };

                    if (field === 'weightage' || field === 'appraiserRating') {
                        updatedRow.appraiserScore = scoreCalculate(updatedRow.appraiserRating, updatedRow.weightage);
                    }

                    if (field === 'weightage' || field === 'reviewerRating') {
                        updatedRow.reviewerScore = scoreCalculate(updatedRow.reviewerRating, updatedRow.weightage);
                    }

                    return updatedRow;
                }


                return row;
            });

            return { ...prev, [section]: updatedSection };
        });
    };

    // Handler for nested array sections (Section B2: strengths, improvements)
    const handleNestedArrayFieldChange = (parentSection, nestedSection, id, field, value) => {
        setFormData(prev => {
            const updatedNested = prev[parentSection][nestedSection].map(row =>
                row.id === id ? { ...row, [field]: value } : row
            );


            return {
                ...prev,
                [parentSection]: {
                    ...prev[parentSection],
                    [nestedSection]: updatedNested,
                },
            };
        });
    };

    // Handler for object fields (remarks, appraisalPermissions)
    const handleObjectFieldChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value },
        }));
    };

    // Generic function to add a row in array-based sections
    const addRow = (section, newRow) => {
        setFormData(prev => ({
            ...prev,
            [section]: [...prev[section], newRow],
        }));
    };

    // Generic function to delete a row from array-based sections (ensuring at least one row remains)
    const deleteRow = (section, id, notificationMessage) => {
        if (formData[section].length === 1) {
            setNotification({
                open: true,
                message: notificationMessage,
                severity: 'warning',
            });

            return;
        }

        setFormData(prev => ({
            ...prev,
            [section]: prev[section].filter(row => row.id !== id),
        }));
    };

    // Functions for nested rows (Section B2)
    const addNestedRow = (parentSection, nestedSection, newRow) => {
        setFormData(prev => ({
            ...prev,
            [parentSection]: {
                ...prev[parentSection],
                [nestedSection]: [...prev[parentSection][nestedSection], newRow],
            },
        }));
    };

    const deleteNestedRow = (parentSection, nestedSection, id, notificationMessage) => {
        if (formData[parentSection][nestedSection].length === 1) {
            setNotification({
                open: true,
                message: notificationMessage,
                severity: 'warning',
            });

            return;
        }

        setFormData(prev => ({
            ...prev,
            [parentSection]: {
                ...prev[parentSection],
                [nestedSection]: prev[parentSection][nestedSection].filter(row => row.id !== id),
            },
        }));
    };

    // Validate entire form across all sections including weightage sum validations
    const validateForm = () => {
        const newErrors = {};

        // Section A: Performance Status validations per row
        formData.sectionA.forEach((row, index) => {
            if (!row.kra.trim()) {
                newErrors[`sectionA-kra-${index}`] = 'KRA is required';
            }

            if (!row.goals.trim()) {
                newErrors[`sectionA-goals-${index}`] = 'Goals are required';
            }

            if (!row.status.trim()) {
                newErrors[`sectionA-status-${index}`] = 'Status is required';
            }

            const appraiserRating = Number(row.appraiserRating);

            if (appraiserRating < 1 || appraiserRating > 5 || isNaN(appraiserRating)) {
                newErrors[`sectionA-appraiserRating-${index}`] = 'Rating must be between 1 and 5';
            }


            // Reviewer rating is only validated if the user is a reviewer
            if (isReviewer == "1") {
                const reviewerRating = Number(row.reviewerRating);

                if (reviewerRating < 1 || reviewerRating > 5 || isNaN(reviewerRating)) {
                    newErrors[`sectionA-reviewerRating-${index}`] = 'Rating must be between 1 and 5';
                }
            }

            const weightage = Number(row.weightage);

            if (row.weightage === '' || weightage < 0 || weightage > 100 || isNaN(weightage)) {
                newErrors[`sectionA-weightage-${index}`] = 'Weightage must be between 0 and 100';
            }

            // const benchmark = Number(row.benchmark);

            // if (row.benchmark === '' || benchmark < 0 || benchmark > 100 || isNaN(benchmark)) {
            //     newErrors[`sectionA-benchmark-${index}`] = 'Benchmark must be between 0 and 100';
            // }
        });

        // Enforce that the total weightage in Section A equals 100%
        const totalWeightageA = formData.sectionA.reduce((sum, row) => sum + Number(row.weightage || 0), 0);

        if (totalWeightageA !== 100) {
            newErrors['sectionA-totalWeightage'] = `Total weightage in Section A must equal 100% (current total: ${totalWeightageA}%)`;
        }

        // Section B1: Significant Contributions / Fallouts validations
        formData.sectionB1.forEach((row, index) => {
            if (!row.contribution.trim()) {
                newErrors[`sectionB1-contribution-${index}`] = 'Contribution is required';
            }

            if (!row.appraiserComment.trim()) {
                newErrors[`sectionB1-appraiserComment-${index}`] = "Appraiser's Comment is required";
            }
        });

        // Section B2: Strengths & Improvement Needs validations
        // Strengths
        formData.sectionB2.strengths.forEach((row, index) => {
            if (!row.strength.trim()) {
                newErrors[`sectionB2-strength-${index}`] = 'Strength is required';
            }

            if (!row.description.trim()) {
                newErrors[`sectionB2-strength-description-${index}`] = 'Description is required';
            }
        });

        // Improvements
        formData.sectionB2.improvements.forEach((row, index) => {
            if (!row.improvement.trim()) {
                newErrors[`sectionB2-improvement-${index}`] = 'Improvement is required';
            }

            if (!row.action.trim()) {
                newErrors[`sectionB2-improvement-action-${index}`] = 'Action plan is required';
            }
        });

        // Section C: KRA & Goals for Upcoming Year validations
        formData.sectionC.forEach((row, index) => {
            if (!row.kra.trim()) {
                newErrors[`sectionC-kra-${index}`] = 'KRA is required';
            }

            if (!row.goals.trim()) {
                newErrors[`sectionC-goals-${index}`] = 'Goals are required';
            }

            const weightage = Number(row.weightage);

            if (row.weightage === '' || weightage < 0 || weightage > 100 || isNaN(weightage)) {
                newErrors[`sectionC-weightage-${index}`] = 'Weightage must be between 0 and 100';
            }

            if (!row.reference.trim()) {
                newErrors[`sectionC-reference-${index}`] = 'Reference is required';
            }
        });

        // Enforce that the total weightage in Section C equals 100%
        const totalWeightageC = formData.sectionC.reduce((sum, row) => sum + Number(row.weightage || 0), 0);

        if (totalWeightageC !== 100) {
            newErrors['sectionC-totalWeightage'] = `Total weightage in Section C must equal 100% (current total: ${totalWeightageC}%)`;
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Form submission handler
    const handleSubmit = async e => {
        e.preventDefault();

        if (!validateForm()) return;
        setLoading(true);

        return;
        const payload = { ...formData, aprconid: apprisalConfigs.aprconid, approval_leavel: currentUserApprovalHistory[0]?.approval_leavel, newtotalReviewerScore: totalReviewerScore, newtotalAppraiserScore: totalAppraisalScore };


        try {
            const response = await axios.post('/api/appraisal/approval/approve-reject', payload);



            if (response.data.status === 200) {
                setLoading(false);
                setNotification({
                    open: true,
                    message: response.data.message,
                    severity: 'success',
                });
                router.push('/appraisal/approval/pending');
            } else if (response.data.status === 400) {
                setLoading(false);
                setNotification({
                    open: true,
                    message: response.data.message,
                    severity: 'error',
                });

            } else {
                setNotification({
                    open: true,
                    message: response.data.message,
                    severity: 'error',
                });
            }
        } catch (error) {
            setNotification({
                open: true,
                message: 'Error submitting data. Try again later.',
                severity: 'error',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper className="shadow-lg rounded-xl mt-10 px-6 py-4 space-y-6 min-h-screen">
            <form onSubmit={handleSubmit}>
                {/* --------------------------
           Section A: Performance Status
        -------------------------- */}
                <Typography variant="h6" className="bg-gradient-to-r from-primary to-purple-800 text-white px-4 py-2 rounded mt-6">
                    Section - A (Performance Status)
                </Typography>
                <Box className="block px-3 pt-2 pb-2">
                    <Typography variant="h6" className="mr-3 text-slate-900">
                        Status Of Individual KRA & Goals: FY {apprisalConfigs.financial_year}
                        <br />
                        Rating Scale: 1 to {rattings.length} ({RattingsLabeling(rattings)})
                    </Typography>
                    <Button
                        onClick={() =>
                            addRow('sectionA', {
                                id: getNextId(),
                                kra: '',
                                goals: '',
                                status: '',
                                benchmark: '',
                                weightage: '',
                                appraiserRating: '',
                                reviewerRating: '',
                            })
                        }
                        variant="contained"
                        className="float-right my-3"
                        color="primary"
                        disabled={loading}
                    >
                        Add KRA
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }} className="rounded-lg mt-2">
                    <TableContainer component={Paper} className="shadow-md">
                        <div className="min-w-max overflow-x-auto">
                            <Table className="min-w-full border-collapse">
                                <TableHead>
                                    {isAppraiser == "1" ? (
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300  border rounded-lg text-center">
                                            {[
                                                'Sl. No.A',
                                                'KRA',
                                                'Goals',
                                                'Status',
                                                'Benchmark',
                                                'Weightage (%)',
                                                'Appraiser Rating',
                                                'Appraiser Score',
                                                'Actions',
                                            ].map(header => (
                                                <TableCell key={header} className="text-center px-3 py-2">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ) : isReviewer == "1" ? (
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300  border rounded-lg text-center">
                                            {[
                                                'Sl. No.',
                                                'KRA',
                                                'Goals',
                                                'Status',
                                                'Benchmark',
                                                'Weightage (%)',
                                                'Appraiser Rating',
                                                'Appraiser Score',
                                                'Reviewer Rating',
                                                'Reviewer Score',
                                                'Actions',
                                            ].map(header => (
                                                <TableCell key={header} className="text-center px-3 py-2">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ) : isHr == "1" ? (
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300  border rounded-lg text-center">
                                            {[
                                                'Sl. No.H',
                                                'KRA',
                                                'Goals',
                                                'Status',
                                                'Benchmark',
                                                'Weightage (%)',
                                                'Appraiser Rating',
                                                'Appraiser Score',
                                                'Reviewer Rating',
                                                'Reviewer Score',
                                                'Actions',
                                            ].map(header => (
                                                <TableCell key={header} className="text-center px-3 py-2">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ) : <>
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300  border rounded-lg text-center">
                                            {[
                                                'Sl. No.1',
                                                'KRA',
                                                'Goals',
                                                'Status',
                                                'Benchmark',
                                                'Weightage (%)',
                                                'Appraiser Rating',
                                                'Reviewer Rating',
                                                'Actions',
                                            ].map(header => (
                                                <TableCell key={header} className="text-center px-3 py-2">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </>}
                                </TableHead>

                                <TableBody>
                                    {formData.sectionA.map((row, index) => (
                                        <TableRow key={row.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>
                                                <TextField
                                                    value={row.kra}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'kra', e.target.value)}
                                                    fullWidth
                                                    error={!!errors[`sectionA-kra-${index}`]}
                                                    helperText={errors[`sectionA-kra-${index}`]}
                                                    autoComplete="off"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    value={row.goals}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'goals', e.target.value)}
                                                    fullWidth
                                                    multiline
                                                    error={!!errors[`sectionA-goals-${index}`]}
                                                    helperText={errors[`sectionA-goals-${index}`]}
                                                    autoComplete="off"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <TextField
                                                    value={row.status}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'status', e.target.value)}
                                                    fullWidth
                                                    multiline
                                                    error={!!errors[`sectionA-status-${index}`]}
                                                    helperText={errors[`sectionA-status-${index}`]}
                                                    autoComplete="off"
                                                />
                                            </TableCell>
                                            <TableCell width="100px">
                                                <TextField
                                                    value={row.benchmark}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'benchmark', e.target.value)}
                                                    fullWidth
                                                    error={!!errors[`sectionA-benchmark-${index}`]}
                                                    helperText={errors[`sectionA-benchmark-${index}`]}
                                                    autoComplete="off"
                                                />
                                            </TableCell>
                                            <TableCell width='50px'>
                                                <Select
                                                    value={row.weightage}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'weightage', e.target.value)}
                                                    fullWidth
                                                    error={!!errors[`sectionA-weightage-${index}`]}
                                                >
                                                    {[...Array(21).keys()].map(num => (
                                                        <MenuItem key={num * 5} value={num * 5}>
                                                            {num * 5}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                                {errors['sectionA-weightage-' + index] && (
                                                    <Typography variant="caption" color="error">
                                                        {errors['sectionA-weightage-' + index]}
                                                    </Typography>
                                                )}

                                            </TableCell>

                                            {isAppraiser == 1 ? (
                                                <>
                                                    <TableCell width='50px'>
                                                        <Select
                                                            value={row.appraiserRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-appraiserRating-${index}`]}

                                                        >
                                                            {rattings
                                                                .filter(rating => rating.is_active === 1)
                                                                .map(rating => (
                                                                    <MenuItem key={rating.rating_id} value={rating.rating_id}>
                                                                        {rating.rating_id}
                                                                    </MenuItem>
                                                                ))}

                                                        </Select>
                                                        {errors[`sectionA-appraiserRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-appraiserRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell Width='100px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.appraiserScore}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserScore', e.target.value)}

                                                        // error={!!errors[`sectionC-weightage-${index}`]}
                                                        // helperText={errors[`sectionC-weightage-${index}`]}
                                                        />
                                                    </TableCell>
                                                </>
                                            ) : isReviewer == "1" ? (
                                                <>
                                                    <TableCell>
                                                        <Select
                                                            value={row.appraiserRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-appraiserRating-${index}`]}
                                                            inputProps={{
                                                                readOnly: false
                                                            }}
                                                        >
                                                            {rattings
                                                                .filter(rating => rating.is_active === 1)
                                                                .map(rating => (
                                                                    <MenuItem key={rating.rating_id} value={rating.rating_id}>
                                                                        {rating.rating_id}
                                                                    </MenuItem>
                                                                ))}

                                                        </Select>
                                                        {errors[`sectionA-appraiserRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-appraiserRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell Width='100px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.appraiserScore}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserScore', e.target.value)}

                                                        // error={!!errors[`sectionC-weightage-${index}`]}
                                                        // helperText={errors[`sectionC-weightage-${index}`]}
                                                        />
                                                    </TableCell>
                                                    <TableCell width='120px'>
                                                        <Select
                                                            value={row.reviewerRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'reviewerRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-reviewerRating-${index}`]}

                                                        >
                                                            {rattings
                                                                .filter(rating => rating.is_active === 1)
                                                                .map(rating => (
                                                                    <MenuItem key={rating.rating_id} value={rating.rating_id}>
                                                                        {rating.rating_id}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {errors[`sectionA-reviewerRating-${index}`] && (
                                                            <Typography variant="caption" color="error" className='text-center'>
                                                                {errors[`sectionA-reviewerRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell Width='100px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.reviewerScore}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'reviewerScore', e.target.value)}

                                                        // error={!!errors[`sectionC-weightage-${index}`]}
                                                        // helperText={errors[`sectionC-weightage-${index}`]}
                                                        />
                                                    </TableCell>
                                                </>
                                            ) : isHr == "1" ? (
                                                <>
                                                    <TableCell>
                                                        <Select
                                                            value={row.appraiserRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-appraiserRating-${index}`]}
                                                            inputProps={{
                                                                readOnly: false
                                                            }}
                                                        >
                                                            {rattings
                                                                .filter(rating => rating.is_active === 1)
                                                                .map(rating => (
                                                                    <MenuItem key={rating.rating_id} value={rating.rating_id}>
                                                                        {rating.rating_id}
                                                                    </MenuItem>
                                                                ))}

                                                        </Select>
                                                        {errors[`sectionA-appraiserRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-appraiserRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell Width='100px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.appraiserScore}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserScore', e.target.value)}

                                                        //error={!!errors[`sectionC-weightage-${index}`]}
                                                        // helperText={errors[`sectionC-weightage-${index}`]}
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Select
                                                            value={row.reviewerRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'reviewerRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-reviewerRating-${index}`]}

                                                        >
                                                            {rattings
                                                                .filter(rating => rating.is_active === 1)
                                                                .map(rating => (
                                                                    <MenuItem key={rating.rating_id} value={rating.rating_id}>
                                                                        {rating.rating_id}
                                                                    </MenuItem>
                                                                ))}
                                                        </Select>
                                                        {errors[`sectionA-reviewerRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-reviewerRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell Width='100px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.reviewerScore}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'reviewerScore', e.target.value)}

                                                        // error={!!errors[`sectionC-weightage-${index}`]}
                                                        // helperText={errors[`sectionC-weightage-${index}`]}
                                                        />
                                                    </TableCell>
                                                </>
                                            ) : <>
                                            </>
                                            }
                                            <TableCell className="text-center">
                                                <IconButton
                                                    onClick={() => deleteRow('sectionA', row.id, 'At least one row is required in Section A.')}
                                                    color="error"
                                                >
                                                    <i className="ri-delete-bin-6-line mr-2 text-base" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TableContainer>
                    <Box>
                        <Typography className='float-end font-semibold mx-2 my-4 text-purple-800'>Total Appraisal Score : {totalAppraisalScore}</Typography>
                        {isReviewer == "1" && (
                            <Typography className='float-end font-semibold mx-2 my-4  text-purple-800'>Total Reviewer Score : {totalReviewerScore}</Typography>
                        )}
                    </Box>
                    {errors['sectionA-totalWeightage'] && (
                        <Typography variant="caption" color="error" className='m-2 font-semibold text-sm'>
                            {errors['sectionA-totalWeightage']}
                        </Typography>
                    )}
                </Paper>

                <Snackbar
                    open={notification.open}
                    autoHideDuration={3000}
                    onClose={() => setNotification({ ...notification, open: false })}
                    message={notification.message}
                />

                {/* --------------------------
           Section B1: Significant Contributions / Fallouts
        -------------------------- */}
                <Box className="mt-10">
                    <Typography variant="h6" className="bg-gradient-to-r from-primary to-purple-800 text-white px-4 py-2 rounded mt-6">
                        SECTION - B1 (Significant Contributions / Fallouts)
                    </Typography>
                    <Box className="flex justify-between items-center px-3 pt-2 pb-2">
                        <Typography variant="h6" className="mr-3 text-slate-900" sx={{ width: '80%' }}>
                            Please list the Significant Contributions / Fallouts to validate the assessment ratings.
                        </Typography>
                        <Button
                            onClick={() =>
                                addRow('sectionB1', { id: getNextId(), contribution: '', appraiserComment: '' })
                            }
                            variant="contained"
                            color="primary"

                            //className="bg-slate-700"
                            disabled={loading}
                        >
                            Add Contributions
                        </Button>
                    </Box>
                    <TableContainer component={Paper} className="shadow-md">
                        <div className="min-w-max overflow-x-auto">
                            <Table className="min-w-full border-collapse">
                                <TableHead>
                                    <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 ">
                                        <TableCell className="text-sm font-semibold">S.No.</TableCell>
                                        <TableCell width='300px' className="text-sm font-semibold">Contributions / Fallouts</TableCell>
                                        {isUser == "1" ? (
                                            <></>
                                        ) : (
                                            <TableCell width='300px' className="text-sm font-semibold"> {`Appraiser's Comments`}</TableCell>
                                        )}
                                        <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {formData.sectionB1.map((row, index) => (
                                        <TableRow key={row.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell width='300px'>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.contribution}
                                                    onChange={e => handleArrayFieldChange('sectionB1', row.id, 'contribution', e.target.value)}
                                                    error={!!errors[`sectionB1-contribution-${index}`]}
                                                    helperText={errors[`sectionB1-contribution-${index}`]}
                                                />
                                            </TableCell>
                                            {isUser == "0" && (
                                                <TableCell>
                                                    <TextField
                                                        fullWidth
                                                        variant="outlined"
                                                        size="small"
                                                        value={row.appraiserComment}
                                                        onChange={e => handleArrayFieldChange('sectionB1', row.id, 'appraiserComment', e.target.value)}
                                                        error={!!errors[`sectionB1-appraiserComment-${index}`]}
                                                        helperText={errors[`sectionB1-appraiserComment-${index}`]}
                                                        inputProps={{
                                                            readOnly: false
                                                        }}
                                                    />
                                                </TableCell>
                                            )}
                                            <TableCell width='300px' className="text-center">
                                                <IconButton
                                                    onClick={() =>
                                                        deleteRow('sectionB1', row.id, 'At least one row is required in Section B1.')
                                                    }
                                                    color="error"
                                                >
                                                    <i className="ri-delete-bin-6-line mr-2 text-base" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TableContainer>

                    {/* --------------------------
             Section B2: Strengths & Improvement Needs
          -------------------------- */}
                    {isUser == "0" && (
                        <>
                            <Typography variant="h6" className="bg-gradient-to-r from-primary to-purple-800 text-white px-4 py-2 rounded mt-6">
                                SECTION - B2 (Strengths & Improvement Needs)
                            </Typography>
                            <Box className="flex justify-between items-center px-3 pt-2 pb-2">
                                <Typography variant="h6" className="mr-3 text-slate-900" sx={{ width: '80%' }}>
                                    Strengths and Areas of Improvement
                                </Typography>
                                <Button
                                    onClick={() =>
                                        addNestedRow('sectionB2', 'strengths', { id: getNextId(), strength: '', description: '' })
                                    }
                                    variant="contained"
                                    color="primary"

                                    //className="bg-slate-700"
                                    disabled={loading}
                                >
                                    Add Strengths
                                </Button>
                            </Box>
                            <TableContainer component={Paper} className="shadow-md my-2">
                                <div className="min-w-max overflow-x-auto">
                                    <Table className="min-w-full border-collapse">
                                        <TableHead>
                                            <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 ">
                                                <TableCell className="text-sm font-semibold">Strength</TableCell>
                                                <TableCell className="text-sm font-semibold">Description</TableCell>
                                                <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {formData.sectionB2.strengths.map((row, index) => (
                                                <TableRow key={row.id}>
                                                    <TableCell>
                                                        <TextField minWidth='300px'
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.strength}
                                                            onChange={e =>
                                                                handleNestedArrayFieldChange('sectionB2', 'strengths', row.id, 'strength', e.target.value)
                                                            }
                                                            error={!!errors[`sectionB2-strength-${index}`]}
                                                            helperText={errors[`sectionB2-strength-${index}`]}
                                                        />
                                                    </TableCell>
                                                    <TableCell width='300px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.description}
                                                            onChange={e =>
                                                                handleNestedArrayFieldChange('sectionB2', 'strengths', row.id, 'description', e.target.value)
                                                            }
                                                            error={!!errors[`sectionB2-strength-description-${index}`]}
                                                            helperText={errors[`sectionB2-strength-description-${index}`]}
                                                        />
                                                    </TableCell >
                                                    <TableCell className="text-center">
                                                        <IconButton
                                                            onClick={() =>
                                                                deleteNestedRow('sectionB2', 'strengths', row.id, 'At least one row is required in Strengths.')
                                                            }
                                                            color="error"
                                                        >
                                                            <i className="ri-delete-bin-6-line mr-2 text-base" />
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </TableContainer>

                            <Box className="flex justify-between items-center px-3 pt-2 pb-2">
                                <Typography variant="h6" className="mr-3 text-slate-900" sx={{ width: '80%' }}>
                                    Areas of Improvement
                                </Typography>
                                <Button
                                    onClick={() =>
                                        addNestedRow('sectionB2', 'improvements', { id: getNextId(), improvement: '', action: '' })
                                    }
                                    variant="contained"

                                    //className="bg-slate-700"
                                    disabled={loading}
                                    color="primary"
                                >
                                    Add Improvement
                                </Button>
                            </Box>
                            <TableContainer component={Paper} className="shadow-md mt-2">
                                <div className="min-w-max overflow-x-auto">
                                    <Table className="min-w-full border-collapse">
                                        <TableHead>
                                            <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 ">
                                                <TableCell width='300px' className="text-sm font-semibold">Improvement</TableCell>
                                                <TableCell width='300px' className="text-sm font-semibold">Action Plan</TableCell>
                                                <TableCell width='300px' className="text-sm font-semibold text-center">Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {formData.sectionB2.improvements.map((row, index) => (
                                                <TableRow key={row.id}>
                                                    <TableCell>
                                                        <TextField minWidth='300px'
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.improvement}
                                                            onChange={e =>
                                                                handleNestedArrayFieldChange('sectionB2', 'improvements', row.id, 'improvement', e.target.value)
                                                            }
                                                            error={!!errors[`sectionB2-improvement-${index}`]}
                                                            helperText={errors[`sectionB2-improvement-${index}`]}
                                                        />
                                                    </TableCell>
                                                    <TableCell width='300px'>
                                                        <TextField
                                                            fullWidth
                                                            variant="outlined"
                                                            size="small"
                                                            value={row.action}
                                                            onChange={e =>
                                                                handleNestedArrayFieldChange('sectionB2', 'improvements', row.id, 'action', e.target.value)
                                                            }
                                                            error={!!errors[`sectionB2-improvement-action-${index}`]}
                                                            helperText={errors[`sectionB2-improvement-action-${index}`]}
                                                        />
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <IconButton
                                                            onClick={() =>
                                                                deleteNestedRow('sectionB2', 'improvements', row.id, 'At least one row is required in Areas of Improvement.')
                                                            }
                                                            color="error"
                                                        >
                                                            <i className="ri-delete-bin-6-line mr-2 text-base" />
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </TableContainer>

                            {isReviewer == "1" && (
                                <Box>
                                    <Typography className="text-sm font-semibold text-gray-600 mb-2 mt-4 mx-2">
                                        Remarks of Reviewer
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        label="Remarks of Reviewer"
                                        variant="outlined"
                                        multiline
                                        rows={3}
                                        value={formData.remarks.reviewerRemarks}
                                        onChange={e => handleObjectFieldChange('remarks', 'reviewerRemarks', e.target.value)}
                                    />
                                </Box>
                            )}
                        </>
                    )}
                </Box>

                {/* --------------------------
           Section C: KRA & Goals for Upcoming Year
        -------------------------- */}
                <Box>
                    <Typography variant="h6" className="bg-gradient-to-r from-primary to-purple-800 text-white px-4 py-2 rounded mt-10">
                        SECTION - C (KRA & Goals for Upcoming Year)
                    </Typography>
                    <Box className="flex justify-between items-center space-x-4 px-2 my-4">
                        <Typography variant="h6" className="mr-3 text-slate-900">
                            Performance Objectives For The Upcoming Financial Year: {nextFy}
                        </Typography>
                        <Button
                            onClick={() =>
                                addRow('sectionC', { id: getNextId(), kra: '', goals: '', weightage: '', reference: '' })
                            }
                            variant="contained"
                            color="primary"
                        >
                            Add Goals
                        </Button>
                    </Box>
                    <TableContainer component={Paper} className="shadow-md">
                        <div className="min-w-max overflow-x-auto">
                            <Table className="min-w-full border-collapse">
                                <TableHead>
                                    <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 ">
                                        <TableCell className="text-sm font-semibold">Sl. No.</TableCell>
                                        <TableCell className="text-sm font-semibold">KRA</TableCell>
                                        <TableCell className="text-sm font-semibold">Goals</TableCell>
                                        <TableCell className="text-sm font-semibold">Weightage</TableCell>
                                        <TableCell className="text-sm font-semibold">Reference</TableCell>
                                        <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {formData.sectionC.map((row, index) => (
                                        <TableRow key={row.id}>
                                            <TableCell width='30px'>{index + 1}</TableCell>
                                            <TableCell>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.kra}
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'kra', e.target.value)}
                                                    error={!!errors[`sectionC-kra-${index}`]}
                                                    helperText={errors[`sectionC-kra-${index}`]}
                                                />
                                            </TableCell>
                                            <TableCell width='300px'>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.goals}
                                                    multiline
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'goals', e.target.value)}
                                                    error={!!errors[`sectionC-goals-${index}`]}
                                                    helperText={errors[`sectionC-goals-${index}`]}
                                                />
                                            </TableCell>
                                            <TableCell Width='100px'>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.weightage}
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'weightage', e.target.value)}
                                                    error={!!errors[`sectionC-weightage-${index}`]}
                                                    helperText={errors[`sectionC-weightage-${index}`]}
                                                />
                                            </TableCell>
                                            <TableCell >
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.reference}
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'reference', e.target.value)}
                                                    error={!!errors[`sectionC-reference-${index}`]}
                                                    helperText={errors[`sectionC-reference-${index}`]}
                                                />
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <IconButton
                                                    onClick={() => deleteRow('sectionC', row.id, 'At least one row is required in Section C.')}
                                                    color="error"
                                                >
                                                    <i className="ri-delete-bin-6-line mr-2 text-base" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TableContainer>
                    {errors['sectionC-totalWeightage'] && (
                        <Typography variant="caption" color="error" className='m-2 font-semibold text-sm'>
                            {errors['sectionC-totalWeightage']}
                        </Typography>
                    )}
                </Box>

                {/* --------------------------
           Section D: Special Recommendation
        -------------------------- */}
                {
                    isUser == "0" && (
                        <>
                            <Typography variant="h6" className="bg-gradient-to-r from-primary to-purple-800 text-white px-4 py-2 rounded mt-10">
                                SECTION - D (Special Recommendation)
                            </Typography>
                            <TableContainer component={Paper} className="shadow-lg rounded overflow-hidden mt-4">
                                <Table className="min-w-full">
                                    <TableBody className="bg-white">
                                        <TableRow className="hover:bg-slate-50 transition">
                                            <TableCell className="bg-slate-100 text-slate-800 font-medium px-3 py-2">
                                                Special Recommendation for Salary Correction
                                            </TableCell>
                                            <TableCell className="font-semibold px-3 py-2">
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={formData.appraisalPermissions.salaryCorrection}
                                                    onChange={e =>
                                                        handleObjectFieldChange('appraisalPermissions', 'salaryCorrection', e.target.value)
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell className="bg-slate-100 text-slate-800 font-medium px-3 py-2">
                                                Special Recommendation for Upgradation / Promotion
                                            </TableCell>
                                            <TableCell className="font-semibold px-3 py-2">
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={formData.appraisalPermissions.upgradation}
                                                    onChange={e =>
                                                        handleObjectFieldChange('appraisalPermissions', 'upgradation', e.target.value)
                                                    }
                                                />
                                            </TableCell>
                                        </TableRow>
                                        <TableRow className="hover:bg-slate-50 transition">
                                            <TableCell className="bg-slate-100 text-slate-800 font-medium px-3 py-2">
                                                Preference/ Ranking Among all recommendation within Department (1,2,3,4)
                                            </TableCell>
                                            <TableCell className="font-semibold px-3 py-2">
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={formData.appraisalPermissions.preference}
                                                    onChange={e =>
                                                        handleObjectFieldChange('appraisalPermissions', 'preference', e.target.value)
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell className="bg-slate-100 text-slate-800 font-medium px-3 py-2">
                                                Justification / Remark /Comments
                                            </TableCell>
                                            <TableCell className="font-semibold px-3 py-2">
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={formData.appraisalPermissions.justification}
                                                    onChange={e =>
                                                        handleObjectFieldChange('appraisalPermissions', 'justification', e.target.value)
                                                    }
                                                    multiline
                                                />
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>

                            </TableContainer>
                        </>
                    )
                }
                {/* --------------------------
           Submit Section
        -------------------------- */}
                {/*  {((isAppraiser == '1' && applicationDetails.apprisar_open == 'Y') || (isReviewer == '1' && applicationDetails.reviewer_open == 'Y')) && (
                    <Box className="flex justify-end p-3 mt-10">

                        {((applicationDetails.apprisar_open == 'Y' || applicationDetails.reviewer_open == 'Y')) && (
                            <Box className='inline mr-3'>
                                <Checkbox
                                    checked={isFinalSubmission}
                                    onChange={handelFinalSubmission}
                                    inputProps={{ 'aria-label': 'controlled' }}
                                />Final Submission</Box>)}
                        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading}>
                            {loading ? 'Updating...' : 'Submit Appraisal'}
                        </Button>
                    </Box>
                )} */}

                {((isAppraiser == '1' && applicationDetails.apprisar_open == 'Y') ||
                    (isReviewer == '1' && applicationDetails.apprisar_open == 'N' && applicationDetails.reviewer_open == 'Y')) && (
                        <Box className="flex justify-end p-3 mt-10">
                            <Box className='inline mr-3'>
                                <Checkbox
                                    checked={isFinalSubmission}
                                    onChange={handelFinalSubmission}
                                    inputProps={{ 'aria-label': 'controlled' }}
                                />Final Submission
                            </Box>
                            <Button
                                onClick={handleSubmit}
                                variant="contained"
                                color="primary"
                                disabled={loading}
                            >
                                {loading ? 'Updating...' : 'Submit Appraisal'}
                            </Button>
                        </Box>
                    )}
            </form >
        </Paper >
    );
};

export default AppraisalTableForm;
