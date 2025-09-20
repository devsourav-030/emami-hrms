'use client';
import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import axios from 'axios';
import dayjs from 'dayjs';
import { TextField, Button, Grid, FormLabel, Card, CardContent, Typography, Box, Autocomplete, Table, TableContainer, TableHead, TableBody, TableCell, TableRow } from '@mui/material';
import * as XLSX from 'xlsx';

import Alert from '@mui/material/Alert';

import writeXlsxFile from 'write-excel-file';

import DynamicDatePicker from '@/components/date-picker/datePicker';
import Loader from '@/components/loder';


const calculateDate = (date) => {
    const givenDate = dayjs(date)
    const today = dayjs()

    const diffYears = today.diff(givenDate, 'year')
    const diffMonths = today.diff(givenDate.add(diffYears, 'year'), 'month')

    return `${diffYears} Years & ${diffMonths} Months`
}

const calculateSPecDate = (sdate, tdate) => {
    const givenDate = dayjs(sdate)
    const today = dayjs(tdate)

    const diffYears = today.diff(givenDate, 'year')
    const diffMonths = today.diff(givenDate.add(diffYears, 'year'), 'month')

    return `${diffYears} Years & ${diffMonths} Months`
}


const ReportForm = ({ FYY, Bunits, alert, department }) => {
    const token = JSON.parse(window.localStorage.getItem('tokenData'));

    const initialData = {
        'userID': token.username,
        'userBusinessUnitId': token.userBusinessUnitId,
        financial_year: '',
        business_unit: '',
        department_id: '',
    };

    const today = new Date().toISOString().split('T')[0];
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [ReportData, setReportData] = useState([]);
    const [oneBackFY, setoneBackFY] = useState([]);
    const [twoBackFY, settwoBackFY] = useState([]);
    const [threeBackFY, setthreeBackFY] = useState([]);
    const [CurrentFY, setCurrentFY] = useState([]);





    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });

    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.business_unit) newErrors.business_unit = 'Branch is required';
        if (!formData.department_id) newErrors.department_id = 'Department is required';
        if (!formData.financial_year) newErrors.financial_year = 'Financial Year is required';


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSend = async (e) => {
        e.preventDefault();
        setReportData([]);

        if (validateForm()) {


            const response = await axios.post('/api/appraisal/appraisal-report', formData)

            if (response.data.success === true) {
                setReportData(response.data.ReportData);
                setoneBackFY(response.data.oneBackFY);
                settwoBackFY(response.data.twoBackFY);
                setthreeBackFY(response.data.threeBackFY);
                setCurrentFY(response.data.CurrentFY);

            }
        }


    };

    const generateExcel = (data, CurrentFY, oneBackFY, twoBackFY, threeBackFY) => {
        const OutFilename = `Appraiser_Report_${CurrentFY}.xlsx`
        const [startYearStr, endYearStr] = CurrentFY.split('-')

        if (!data || data.length === 0) {
            console.error("No data available to generate Excel");

            return;
        }


        const headerMapping = [
            { header: 'S.N.', key: 'serial_no' },
            { header: 'EMP CODE', key: 'employee_Id' },
            { header: 'SAP ID', key: 'emp_sap_id' },
            { header: 'CADRE', key: 'employee_grpoup' },
            { header: 'NAME', key: 'employee_name' },
            { header: 'UNIT', key: 'sbu' },
            { header: 'FUNCTION', key: 'funname' },
            { header: 'DEPARTMENT', key: 'deptname' },
            { header: 'SECTION', key: 'section' },
            { header: 'QUALIFICATION', key: 'qualification' },
            { header: 'DESIGNATION', key: 'job_title' },
            { header: 'GRADE', key: 'grade' },
            { header: 'D.O.J.', key: 'joining_date' },
            { header: 'D.O.B.', key: 'date_of_birth' },
            { header: 'AGE', key: 'age' }, // Calculated
            { header: 'TOTAL EXPR.', key: 'total_experience' }, // Calculated till 31-03-2025
            { header: 'Tenure in EMPL as on 31/03/' + endYearStr + ' (in yrs)', key: 'tenure_date' }, // Calculated till 31-03-2024
            { header: 'RATING (' + threeBackFY + ')', key: 'rating_3' },
            { header: 'RATING (' + twoBackFY + ')', key: 'rating_2' },
            { header: 'RATING (' + oneBackFY + ')', key: 'rating_1' },
            { header: 'REVISED RATING (' + CurrentFY + ')', key: 'totalAppraiserScore' },
            { header: 'LAST PROM', key: 'last_promotion' }, // Placeholder (not in API)
            { header: 'ORIGINAL RATING BY DEPT', key: 'apprisar_department' },
            { header: 'Salary Revision Request by HOD', key: 'salaryCorrection' },
            { header: 'PROM / UPGRADATION RECCO. BY DEPT', key: 'upgradation' },
            { header: 'Preference Ranking For Promotion/Upgradation', key: 'preference' }
        ];

        const headers = headerMapping.map(h => ({
            value: h.header,
            type: String
        }));

        const worksheetData = [
            headers,
            ...data.map((item, index) => {


                return headerMapping.map(h => {
                    let value = '';

                    if (h.key === 'serial_no') {
                        value = index + 1;
                    } else if (h.key === 'age') {
                        value = calculateDate(item.date_of_birth);
                    } else if (h.key === 'total_experience') {
                        value = calculateDate(item.joining_date);
                    } else if (h.key === 'tenure_date') {
                        value = calculateSPecDate(item.joining_date, `20${endYearStr}-03-31`);
                    } else if (h.key === 'joining_date' || h.key === 'date_of_birth') {
                        value = item[h.key] ? dayjs(item[h.key]).format('DD-MM-YYYY') : '';
                    } else {
                        value = item[h.key] ?? '';
                    }

                    return {
                        value,
                        type: typeof value === 'number' ? Number : String
                    };
                });
            })
        ];

        // Generate and download the Excel file
        writeXlsxFile(worksheetData, {
            fileName: OutFilename
        });
    };



    return (
        <>
            <Card>
                <CardContent className='P-6 m-8'>
                    <form onSubmit={handleSend} style={{ width: '100%', margin: 'auto' }}>
                        <Grid container spacing={5}>
                            <Grid item md={12} xs={12} sm={12}>
                                <Typography component='h3' color='primary' className='font-semibold text-2xl'>
                                    PMS Report
                                </Typography>
                            </Grid>
                            {alert && <Grid item md={12} xs={12} sm={12}>{alert}</Grid>}
                            <Grid item md={4} xs={12} sm={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Branch </FormLabel>
                                <Autocomplete
                                    disableCloseOnSelect
                                    options={Bunits}
                                    getOptionLabel={(option) => option.label}

                                    onChange={(event, newValue) => {
                                        handleFormChange('business_unit', newValue?.id || '');

                                    }}
                                    value={Bunits.find((b) => b.id === formData.business_unit) || null}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Business Unit"
                                            error={!!errors.business_unit}
                                            helperText={errors.business_unit}
                                        />
                                    )}
                                    className='mt-3'
                                />
                            </Grid>
                            <Grid item md={4} xs={12} sm={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Select Department </FormLabel>
                                <Autocomplete
                                    disableCloseOnSelect
                                    options={department}
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, newValue) => handleFormChange('department_id', newValue?.id || '')}
                                    value={department.find((b) => b.id === formData.department_id) || null}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="department"
                                            error={!!errors.department_id}
                                            helperText={errors.department_id}
                                        />
                                    )}
                                    className='mt-3'
                                />
                            </Grid>
                            <Grid item md={4} xs={12} sm={12} className='pb-3'>
                                <Box className='mb-3'>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                                        Select Financial Year
                                    </FormLabel>
                                </Box>
                                <Box className='mt-3'>
                                    <Autocomplete
                                        disableCloseOnSelect
                                        options={FYY}
                                        getOptionLabel={(option) => option.label}
                                        onChange={(event, newValue) => handleFormChange('financial_year', newValue?.id || '')}
                                        value={FYY.find((b) => b.id === formData.financial_year) || null}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="Financial Year"
                                                error={!!errors.financial_year}
                                                helperText={errors.financial_year}
                                            />
                                        )}
                                        className='mt-3'
                                    />
                                </Box>
                            </Grid>
                        </Grid>
                        <Box className='flex justify-end align-middle'>
                            <Button variant='contained' className='mt-3' type='submit'>
                                Generate Report
                            </Button>
                        </Box>
                        {loading && <Loader />}
                    </form>
                </CardContent>
            </Card>

            {
                ReportData.length > 0 && (
                    <Box className="mt-6">
                        <CardContent className='relative p-6 m-8 overflow-auto'>
                            <div className='flex flex-row items-center justify-between overflow-x-hidden'>
                                <Typography variant="h6" gutterBottom>
                                    PMS Report Data
                                </Typography>
                                <Button variant='contained' className='mb-3' type='submit' onClick={(e) => generateExcel(ReportData, CurrentFY, oneBackFY, twoBackFY, threeBackFY)}>Download</Button>
                            </div>
                            <Table>
                                <TableContainer className='bg-white min-w-full border border-gray-100 rounded'>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell className="px-4 py-2 border border-gray-300">S.N.</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">EMP CODE</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">SAP ID</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">CADRE</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">NAME</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">UNIT</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">FUNCTION</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">DEPARTMENT</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">SECTION</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">QUALIFICATION</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">DESIGNATION</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">GRADE</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">D.O.J.</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">D.O.B.</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">AGE</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">TOTAL EXPR.</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">Tenure in EMPL as on 31/03/2025 (in yrs)</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">RATING (2021-22)</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">RATING (2022-23)</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">RATING (2023-24)</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">REVISED RATING (2024-25)</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">LAST PROM</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">ORIGINAL RATING BY DEPT</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">Salary Revision Request by HOD</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">PROM / UPGRADATION RECCO. BY DEPT</TableCell>
                                            <TableCell className="px-4 py-2 border border-gray-300">Preference Ranking For Promotion/Upgradation</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {ReportData.map((row, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="px-4 py-2 border border-gray-300">{index + 1}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.employee_Id}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.emp_sap_id}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.employee_grpoup}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.employee_name}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.sbu}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.funname}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.deptname}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.section}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.qualification}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.job_title}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.grade}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{dayjs(row.joining_date).format("DD-MM-YYYY")}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{dayjs(row.date_of_birth).format("DD-MM-YYYY")}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{calculateDate(row.date_of_birth)}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{calculateDate(row.joining_date)}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{calculateSPecDate(row.joining_date, `2025-03-31`)}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.rating_3}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.rating_2}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.rating_1}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.totalAppraiserScore}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.last_promotion}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.apprisar_department}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.salaryCorrection}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.upgradation}</TableCell>
                                                <TableCell className="px-4 py-2 border border-gray-300">{row.preference}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </TableContainer>
                            </Table>
                        </CardContent>

                    </Box>
                )
            }
        </>
    );

    // Helper function to generate financial year options
    function generateFinancialYears() {
        const years = [];
        const currentYear = new Date().getFullYear();

        for (let i = 0; i < 10; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;

            years.push({
                value: `${startYear}-04-01`,
                label: `${startYear}-${endYear}`,
            });
        }


        return years;
    }
};

export default ReportForm;
