'use client'

import React, { useRef, useState } from 'react';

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
    IconButton,
} from '@mui/material';

const AppraisalTableForm = ({ userDetails, apprisalConfigs, rattings, oldrattings, nextFy, oneLastFy, towLastFy, threeLastFy, LastKra }) => {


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
        sectionA: Array.isArray(LastKra) && LastKra.length > 0
            ? LastKra.map(SECA => ({
                id: getNextId(),
                kra: SECA.kra,
                goals: SECA.goals,
                status: '',
                benchmark: SECA.benchmark,
                weightage: SECA.weightage,
                appraiserRating: '',
                reviewerRating: '',
                appraiserScore: '',
                reviewerScore: '',
            }))
            : [
                {
                    id: getNextId(),
                    kra: '',
                    goals: '',
                    status: '',
                    benchmark: '',
                    weightage: '',
                    appraiserRating: '',
                    reviewerRating: '',
                },
            ],
        sectionB1: [
            { id: getNextId(), contribution: '', appraiserComment: '' },
        ],
        sectionB2: {
            strengths: [
                { id: getNextId(), strength: '', description: '' },
            ],
            improvements: [
                { id: getNextId(), improvement: '', action: '' },
            ],
        },
        sectionC: [
            { id: getNextId(), kra: '', goals: '', weightage: '', reference: '' },
        ],
        remarks: {
            reviewerRemarks: '',
        },
        appraisalPermissions: {
            salaryCorrection: '',
            promotion: '',
            upgradation: '',
            justification: '',
            preference: '',
            rating: '',

        },

    };

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [isUser, setisUser] = useState(1);
    const [totalWatage, settotalWatage] = useState(0);
    const [totalWatageC, settotalWatageC] = useState(0);

    const [notification, setNotification] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    const calculateTotalWeightageA = () => {
        const totalWeightageA = formData.sectionA.reduce((sum, row) => {
            const weightage = Number(row.weightage || 0);


            return sum + weightage;
        }, 0);

        settotalWatage(totalWeightageA);

        return totalWeightageA;
    };

    const validateTotalWeightageA = () => {
        const totalWeightageA = formData.sectionA.reduce((sum, row) => {
            return sum + Number(row.weightage || 0);
        }, 0);

        if (totalWeightageA > 100) {
            setErrors(prevErrors => ({
                ...prevErrors,
                sectionA_totalWeightage: 'Total weightage cannot exceed 100%.'
            }));
        } else {
            setErrors(prevErrors => {
                const { sectionA_totalWeightage, ...rest } = prevErrors;


                return rest;
            });
        }
    };

    React.useEffect(() => {
        calculateTotalWeightageA();
        validateTotalWeightageA();
    }, [formData.sectionA]);

    const calculateTotalWeightageC = () => {
        const totalWeightageC = formData.sectionC.reduce((sum, row) => {
            const weightage = Number(row.weightage || 0);


            return sum + weightage;
        }, 0);

        settotalWatageC(totalWeightageC);

        return totalWeightageC;
    };

    const validateTotalWeightageC = () => {
        const totalWeightageC = formData.sectionC.reduce((sum, row) => {
            return sum + Number(row.weightage || 0);
        }, 0);

        if (totalWeightageC > 100) {
            setErrors(prevErrors => ({
                ...prevErrors,
                sectionC_totalWeightage: 'Total weightage cannot exceed 100%.'
            }));
        } else {
            setErrors(prevErrors => {
                const { sectionA_totalWeightage, ...rest } = prevErrors;


                return rest;
            });
        }
    };

    React.useEffect(() => {
        calculateTotalWeightageC();
        validateTotalWeightageC();
    }, [formData.sectionC]);

    const RattingsLabeling = (rattings) => {
        rattings.sort((a, b) => b.rating_id - a.rating_id);

        // Format the output
        const formattedOutput = rattings.map(r => `${r.rating_id} - ${r.rating_name}`).join(', ');


        return formattedOutput;
    }

    // Generic handler for array-based sections (Section A, B1, C)
    const handleArrayFieldChange = (section, id, field, value) => {
        setFormData(prev => {
            const updatedSection = prev[section].map(row =>
                row.id === id ? { ...row, [field]: value } : row
            );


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

            // const appraiserRating = Number(row.appraiserRating);

            // if (appraiserRating < 1 || appraiserRating > 5 || isNaN(appraiserRating)) {
            //     newErrors[`sectionA-appraiserRating-${index}`] = 'Rating must be between 1 and 5';
            // }

            // const reviewerRating = Number(row.reviewerRating);

            // if (reviewerRating < 1 || reviewerRating > 5 || isNaN(reviewerRating)) {
            //     newErrors[`sectionA-reviewerRating-${index}`] = 'Rating must be between 1 and 5';
            // }

            const weightage = Number(row.weightage);

            if (row.weightage === '' || weightage < 0 || weightage > 100 || isNaN(weightage)) {
                newErrors[`sectionA-weightage-${index}`] = 'Weightage must be between 0 and 100';
            }

            //const benchmark = Number(row.benchmark);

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

            // if (!row.appraiserComment.trim()) {
            //     newErrors[`sectionB1-appraiserComment-${index}`] = "Appraiser's Comment is required";
            // }
        });

        // Section B2: Strengths & Improvement Needs validations
        // Strengths
        // formData.sectionB2.strengths.forEach((row, index) => {
        //     if (!row.strength.trim()) {
        //         newErrors[`sectionB2-strength-${index}`] = 'Strength is required';
        //     }

        //     if (!row.description.trim()) {
        //         newErrors[`sectionB2-strength-description-${index}`] = 'Description is required';
        //     }
        // });

        // Improvements
        // formData.sectionB2.improvements.forEach((row, index) => {
        //     if (!row.improvement.trim()) {
        //         newErrors[`sectionB2-improvement-${index}`] = 'Improvement is required';
        //     }

        //     if (!row.action.trim()) {
        //         newErrors[`sectionB2-improvement-action-${index}`] = 'Action plan is required';
        //     }
        // });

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
        const payload = { ...formData, one_apprisal_approver: userDetails.one_apprisal_approver, two_apprisal_approver: userDetails.two_apprisal_approver, employee_id: userDetails.emp_sap_id, aprconid: apprisalConfigs.aprconid, financial_year: apprisalConfigs.financial_year };


        try {
            const response = await axios.post('/api/appraisal/save-appraisal', payload);

            if (response.data.status === 200) {
                setLoading(false);
                setNotification({
                    open: true,
                    message: response.data.message,
                    severity: 'success',
                });
                router.push('/appraisal');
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
                                    {isUser == "0" ? (
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 border-b">
                                            {["Sl. No.", "KRA", "Goals", "Status", "Benchmark", "Weightage (%)", "Appraiser Rating", "Reviewer Rating", "Actions"].map(header => (
                                                <TableCell key={header} className="text-center px-4 py-2 font-semibold">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ) : (
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300 border-b">
                                            {["Sl. No.", "KRA", "Goals", "Status", "Benchmark", "Weightage (%)", "Actions"].map(header => (
                                                <TableCell key={header} className="text-center px-4 py-2 font-semibold">
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    )}
                                </TableHead>
                                <TableBody>
                                    {formData.sectionA.map((row, index) => (
                                        <TableRow key={row.id} className="border-b py-5 hover:bg-gray-50 transition">
                                            <TableCell width='30px' className="text-center px-4 py-2">{index + 1}</TableCell>
                                            <TableCell width='300px'>
                                                <TextField
                                                    value={row.kra}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'kra', e.target.value)}
                                                    fullWidth
                                                    multiline
                                                    error={!!errors[`sectionA-kra-${index}`]}
                                                    helperText={errors[`sectionA-kra-${index}`]}
                                                    autoComplete="off"
                                                />
                                            </TableCell>
                                            <TableCell width='400px' >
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
                                            <TableCell width='300px'>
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
                                            <TableCell width='20px'>
                                                <TextField
                                                    value={row.benchmark}
                                                    onChange={e => handleArrayFieldChange('sectionA', row.id, 'benchmark', e.target.value)}
                                                    fullWidth
                                                    error={!!errors[`sectionA-benchmark-${index}`]}
                                                    helperText={errors[`sectionA-benchmark-${index}`]}
                                                    autoComplete="off"
                                                    required
                                                />
                                            </TableCell>
                                            <TableCell Width='100px'>
                                                <Select
                                                    value={row.weightage}
                                                    onChange={e => {
                                                        handleArrayFieldChange('sectionA', row.id, 'weightage', e.target.value);

                                                        calculateTotalWeightageA();
                                                    }}
                                                    fullWidth
                                                    error={!!errors[`sectionA-weightage-${index}`]}
                                                >
                                                    {[...Array(21).keys()].map(num => (
                                                        <MenuItem key={num * 5} value={num * 5}>
                                                            {num * 5}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                                {errors[`sectionA-weightage-${index}`] && (
                                                    <Typography variant="caption" color="error">
                                                        {errors[`sectionA-weightage-${index}`]}
                                                    </Typography>
                                                )}
                                            </TableCell>
                                            {isUser == "0" && (
                                                <>
                                                    <TableCell width='50px'>
                                                        <Select
                                                            value={row.appraiserRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'appraiserRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-appraiserRating-${index}`]}
                                                            inputProps={{ readOnly: true }}
                                                        >
                                                            {[1, 2, 3, 4, 5].map(num => (
                                                                <MenuItem key={num} value={num}>
                                                                    {num} - {['Below Expectations', 'Partially Meets Expectations', 'Meets Expectations', 'Exceeds Expectations', 'Far Exceeds Expectations'][num - 1]}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {errors[`sectionA-appraiserRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-appraiserRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell width='50px'>
                                                        <Select
                                                            value={row.reviewerRating}
                                                            onChange={e => handleArrayFieldChange('sectionA', row.id, 'reviewerRating', e.target.value)}
                                                            fullWidth
                                                            error={!!errors[`sectionA-reviewerRating-${index}`]}
                                                            inputProps={{ readOnly: true }}
                                                        >
                                                            {[1, 2, 3, 4, 5].map(num => (
                                                                <MenuItem key={num} value={num}>
                                                                    {num} - {['Below Expectations', 'Partially Meets Expectations', 'Meets Expectations', 'Exceeds Expectations', 'Far Exceeds Expectations'][num - 1]}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                        {errors[`sectionA-reviewerRating-${index}`] && (
                                                            <Typography variant="caption" color="error">
                                                                {errors[`sectionA-reviewerRating-${index}`]}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                </>
                                            )}
                                            <TableCell className="text-center px-4 py-2">
                                                <IconButton
                                                    onClick={() => deleteRow('sectionA', row.id, 'At least one row is required in Section A.')}
                                                    color="error"
                                                >
                                                    <i className="ri-delete-bin-6-line text-base" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>

                            </Table>
                        </div>
                    </TableContainer>
                    <Typography className='float-end font-medium m-2 text-slate-900'>Total Weightage : {totalWatage}</Typography>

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
                        <Table>
                            <TableHead>
                                <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300">
                                    <TableCell className="text-sm font-semibold">S.No.</TableCell>
                                    <TableCell className="text-sm font-semibold">Contributions / Fallouts</TableCell>
                                    {isUser == "1" ? (
                                        <></>
                                    ) : (
                                        <TableCell className="text-sm font-semibold"> {`Appraiser's Comments`}</TableCell>
                                    )}
                                    <TableCell className="text-sm font-semibold text-center" width='10px'>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {formData.sectionB1.map((row, index) => (
                                    <TableRow key={row.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>
                                            <TextField
                                                fullWidth
                                                variant="outlined"
                                                size="small"
                                                multiline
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
                                                        readOnly: true
                                                    }}
                                                />
                                            </TableCell>
                                        )}
                                        <TableCell className="text-center">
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
                                <Table>
                                    <TableHead>
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300">
                                            <TableCell className="text-sm font-semibold">Strength</TableCell>
                                            <TableCell className="text-sm font-semibold">Description</TableCell>
                                            <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {formData.sectionB2.strengths.map((row, index) => (
                                            <TableRow key={row.id}>
                                                <TableCell>
                                                    <TextField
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
                                                <TableCell>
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
                                                </TableCell>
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
                                <Table>
                                    <TableHead>
                                        <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300">
                                            <TableCell className="text-sm font-semibold">Improvement</TableCell>
                                            <TableCell className="text-sm font-semibold">Action Plan</TableCell>
                                            <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {formData.sectionB2.improvements.map((row, index) => (
                                            <TableRow key={row.id}>
                                                <TableCell>
                                                    <TextField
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
                                                <TableCell>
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
                            </TableContainer>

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
                                    <TableRow className="bg-gradient-to-l from-slate-200 to-slate-300">
                                        <TableCell className="text-sm font-semibold">Sl. No.</TableCell>
                                        <TableCell className="text-sm font-semibold">KRA</TableCell>
                                        <TableCell className="text-sm font-semibold">Goals</TableCell>
                                        <TableCell className="text-sm font-semibold">Weightage</TableCell>
                                        <TableCell className="text-sm font-semibold">Reference/Bechmarks</TableCell>
                                        <TableCell className="text-sm font-semibold text-center">Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {formData.sectionC.map((row, index) => (
                                        <TableRow key={row.id}>
                                            <TableCell width='30px'>{index + 1}</TableCell>
                                            <TableCell width='300px'>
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
                                            <TableCell width='400px'>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    multiline
                                                    value={row.goals}
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'goals', e.target.value)}
                                                    error={!!errors[`sectionC-goals-${index}`]}
                                                    helperText={errors[`sectionC-goals-${index}`]}
                                                />
                                            </TableCell>
                                            <TableCell Width='30px'>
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
                                            <TableCell width='50px'>
                                                <TextField
                                                    fullWidth
                                                    variant="outlined"
                                                    size="small"
                                                    value={row.reference}
                                                    onChange={e => handleArrayFieldChange('sectionC', row.id, 'reference', e.target.value)}
                                                    error={!!errors[`sectionC-reference-${index}`]}
                                                    helperText={errors[`sectionC-reference-${index}`]}
                                                    required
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
                    <Typography className='float-end font-medium m-2 text-slate-900'>Total Weightage : {totalWatageC}</Typography>
                    {errors['sectionC-totalWeightage'] && (
                        <Typography variant="caption" color="error" className='m-2 font-semibold text-sm'>
                            {errors['sectionC-totalWeightage']}
                        </Typography>
                    )}
                </Box>

                {/* --------------------------
           Section D: Special Recommendation
        -------------------------- */}
                {isUser == "0" && (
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
                )}
                {/* --------------------------
           Submit Section
        -------------------------- */}
                <Box className="flex justify-end p-3 mt-10">
                    <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Form'}
                    </Button>
                </Box>
            </form>
        </Paper >
    );
};

export default AppraisalTableForm;
