'use client'
import React, { useState, useEffect } from 'react';

import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import { TextField, Button, Grid, FormLabel, Card, CardContent, Typography, Box, Autocomplete, Table, TableContainer, TableHead, TableBody, TableCell, TableRow } from '@mui/material';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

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

const AppraisalRatingPage = () => {
    const [alertMsg, setAlertMsg] = useState(null);
    const [totalUserCount, settotalUserCount] = useState(0);
    const [apprisalData, setApprisalData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [ReportData, setReportData] = useState([]);
    const [oneBackFY, setoneBackFY] = useState([]);
    const [twoBackFY, settwoBackFY] = useState([]);
    const [threeBackFY, setthreeBackFY] = useState([]);
    const [CurrentFY, setCurrentFY] = useState([]);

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

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const userBusinessUnitId = token.userBusinessUnitId
        const session = localStorage.getItem("successmsg");

        const getReport = async () => {
            try {
                const response = await axios.post('/api/appraisal/appraisal-report', {
                    userId: user, userBusinessUnitId: userBusinessUnitId
                })

                if (response.data.success === true) {
                    setReportData(response.data.ReportData);
                    setoneBackFY(response.data.oneBackFY);
                    settwoBackFY(response.data.twoBackFY);
                    setthreeBackFY(response.data.threeBackFY);
                    setCurrentFY(response.data.CurrentFY);
                    settotalUserCount(2);
                } else {
                    settotalUserCount(0);
                }






            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        getReport()
    }, [])



    if (totalUserCount == '2') {
        return (
            <div className="flex justify-center items-center h-screen ">
                <div className="text-center overflow-auto">
                    <h1 className="text-2xl font-bold mb-4">PMS Report Data</h1>
                    {
                        ReportData.length > 0 && (
                            <Box className="mt-6 overflow-auto">

                                <CardContent className='P-6 m-8'>
                                    <div className='flex flex-row items-center justify-between'>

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
                </div>
            </div>
        );
    } else {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">No Data Available For Report</h1>
                    <p className="text-gray-600">Or you have no apprise.</p>
                </div>
            </div>
        );
    }




};

export default AppraisalRatingPage;
