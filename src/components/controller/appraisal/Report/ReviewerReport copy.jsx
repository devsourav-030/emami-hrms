'use client'
import React, { useState, useEffect } from 'react';

import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);


const RevewierRatingPage = () => {
    const [alertMsg, setAlertMsg] = useState(null);
    const [totalUserCount, settotalUserCount] = useState(0);
    const [apprisalData, setApprisalData] = useState([]);
    const [loading, setLoading] = useState(false);


    const generateExcel = (data, CurrentFY, oneBackFY, twoBackFY, threeBackFY) => {
        const OutFilename = `Reviewer_Report_${CurrentFY}.xlsx`
        const [startYearStr, endYearStr] = CurrentFY.split('-')

        if (!data || data.length === 0) {
            console.error("No data available to generate Excel");

            return;
        }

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

        const headerMapping = [
            { header: 'S.N.', key: 'serial_no' },
            { header: 'EMP CODE', key: 'employee_Id' },
            { header: 'SAP ID', key: 'emp_sap_id' },
            { header: 'CADRE', key: 'employee_grpoup' },
            { header: 'NAME', key: 'employee_name' },
            { header: 'UNIT', key: 'payroll_area' },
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
            { header: 'REVISED RATING (' + CurrentFY + ')', key: 'totalReviewerScore' },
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
                const response = await axios.post('/api/appraisal/reviewer-report', {
                    userId: user, userBusinessUnitId: userBusinessUnitId
                })


                if (response.data.success === true && response.data.ReportData.length > 0) {
                    settotalUserCount(2);
                    generateExcel(response.data.ReportData, response.data.CurrentFY, response.data.oneBackFY, response.data.twoBackFY, response.data.threeBackFY);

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
            <div className="flex justify-center items-center h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Report Data Downloading</h1>
                    <p className="text-gray-600">If not downloaded reload the page.</p>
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

export default RevewierRatingPage;
