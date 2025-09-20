import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box } from "@mui/material";

import dayjs from "dayjs";
import duration from 'dayjs/plugin/duration'

dayjs.extend(duration)
import AppraisalTableForm from "./FormDetailsBody";

const calculateDate = (date) => {
    const givenDate = dayjs(date)
    const today = dayjs()

    const diffYears = today.diff(givenDate, 'year')
    const diffMonths = today.diff(givenDate.add(diffYears, 'year'), 'month')

    return `${diffYears} Years & ${diffMonths} Months`
}

export default function PersonalDetailsTable({ userDetails,
    apprisalConfigs,
    rattings,
    applicationDetails,
    sectionAData,
    sectionBOneData,
    sectionBTImpData,
    sectionBTStrData,
    sectionCData,
    sectionDData,
    approvalHistory,
    ApprovalID, oldrattings, nextFy, oneLastFy, towLastFy, threeLastFy }) {
    const performance_ratingsVal =
        oldrattings && oldrattings.length > 0
            ? oldrattings
                .map((item) => `FY-${item.financial_year}(${item.rating})`)
                .join(', ')
            : `${oneLastFy}(0), ${towLastFy}(0), ${threeLastFy}(0)`;

    const appraisalDetails = {
        appraise: `${userDetails.prefix} ${userDetails.firstname} ${userDetails.lastname}`,
        emp_code: userDetails.emp_sap_id,
        appraiser: userDetails.one_apprisal_approver_name,

        //appraiser: userDetails.one_apprisal_approver,
        designation: userDetails.job_title,
        department: userDetails.department,
        reviewer: userDetails.two_apprisal_approver_name,
        date_of_joining: dayjs(userDetails.joining_date).format("DD-MM-YYYY"),
        date_of_birth: dayjs(userDetails.date_of_birth).format("DD-MM-YYYY"),
        tenure: calculateDate(userDetails.joining_date),
        education: userDetails.qualification,
        performance_ratings: performance_ratingsVal,
        age: calculateDate(userDetails.date_of_birth),
    };

    return (
        <>
            <TableContainer component={Paper} className="shadow-lg rounded overflow-hidden">
                <Table className="min-w-full">
                    <TableHead>
                        <TableRow className="bg-primary">
                            <TableCell colSpan={10} align="center" className="text-white text-xl font-medium py-3">
                                Personal Details
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className="bg-white">
                        <TableRow className="hover:bg-blue-50 transition">
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Name of the Appraise</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.appraise}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Employee Code</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.emp_code}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Appraiser</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.appraiser}</TableCell>
                        </TableRow>

                        <TableRow className="hover:bg-blue-50 transition">
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Designation</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.designation}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Department</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.department}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Reviewer</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.reviewer}</TableCell>
                        </TableRow>

                        <TableRow className="hover:bg-blue-50 transition">
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Date of Joining (DD-MM-YYYY)</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.date_of_joining}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Date of Birth (DD-MM-YYYY)</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.date_of_birth}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Tenure in EPML</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.tenure}</TableCell>
                        </TableRow>

                        <TableRow className="hover:bg-blue-50 transition">
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Highest Educational Qualification</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.education}</TableCell>
                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Last 3 years Performance Ratings</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.performance_ratings}</TableCell>

                            <TableCell className="bg-gray-100 text-slate-800 font-medium px-3 py-2">Age</TableCell>
                            <TableCell className='font-semibold px-3 py-2'>{appraisalDetails.age}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            <Box>
                <AppraisalTableForm userDetails={userDetails}
                    apprisalConfigs={apprisalConfigs}
                    rattings={rattings}
                    applicationDetails={applicationDetails}
                    sectionAData={sectionAData}
                    sectionBOneData={sectionBOneData}
                    sectionBTImpData={sectionBTImpData}
                    sectionBTStrData={sectionBTStrData}
                    sectionCData={sectionCData}
                    sectionDData={sectionDData}
                    approvalHistory={approvalHistory}
                    ApprovalID={ApprovalID}
                    oldrattings={oldrattings}
                    nextFy={nextFy}
                    oneLastFy={oneLastFy}
                    towLastFy={towLastFy}
                    threeLastFy={threeLastFy}
                />
            </Box>
        </>
    );
}
