'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import dayjs from 'dayjs';

import Loader from '@components/loder'
import ResignList from "@/views/hr/resignation/Index";

const getStatusValue = (status) => {
    switch (status) {
        case 0:
            return "Applied"; // Status 0: Pending
        case 1:
            return "Approved"; // Status 1: Approved
        case 2:
            return "On-Process"
        case 3:
            return "Rejected"
        case 4:
            return "Withdraw"
        default:
            return "Unknown"; // Default case for other statuses
    }
};


const ResignPage = () => {
    const searchParams = useSearchParams();
    const [applicants, setApplicans] = useState([]);
    const [loading, setLoading] = useState(true)
    const [applicantsRawData, setapplicantsRawData] = useState([]);
    // const [applicationCounter, setApplicationCounter] = useState([]);




    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                let userID = parsedData.username;
                const response = await axios.post('/api/hr/employee/resignation/approved-resignation', { userID: userID });
                setapplicantsRawData(response.data);
                const mappedData = Array.isArray(response.data) ? response.data.map((item, index) => ({
                    id: index + 1,
                    reg_id: item.reg_id,
                    fullName: item.firstname + ' ' + item.lastname,
                    employeeCode: item.employee_id,
                    designation: item.job_title,
                    department: item.department,
                    lastWorkingDay: dayjs(item.last_working_day).format("DD-MM-YYYY"),
                    request_release_date: dayjs(item.request_release_date).format("DD-MM-YYYY"),
                    status: getStatusValue(item.status),
                    created_time: dayjs(item.created_time).format("DD-MM-YYYY"),
                })) : [];

                setApplicans(mappedData);

            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, []);

    if (loading) {
        return <Loader />
    }


    return <ResignList rows={applicants} applicantsRawData={applicantsRawData} />

    // return <ResignList rows={applicants} counterList={applicationCounter} />
}

export default ResignPage;
