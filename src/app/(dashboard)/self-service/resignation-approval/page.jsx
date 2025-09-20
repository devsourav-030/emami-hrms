'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import dayjs from 'dayjs';

import Loader from '@components/loder'
import ResignList from "@/views/self-service/resignation/approval-pending";

const getStatusValue = (status) => {
    switch (status) {
        case 0:
            return "Acceptance pending"; // Status 0: Pending
        case 1:
            return "Approved"; // Status 1: Approved
        case 2:
            return "Acceptance pending"
        case 3:
            return "Rejected"
        case 4:
            return "Withdraw"
        case 5:
            return "Review"
        default:
            return "Acceptance pending"; // Default case for other statuses
    }
};


const ResignPage = () => {
    const searchParams = useSearchParams();
    const [applicants, setApplicans] = useState([]);
    const [loading, setLoading] = useState(true)

    // const [applicationCounter, setApplicationCounter] = useState([]);




    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                let userID = parsedData.username;
                const response = await axios.post('/api/self-service/resignation/approval/user-resignation-lists', { userID: userID });


                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.forow_id,
                    reg_id: item.reg_id,
                    fullName: item.firstname + ' ' + item.lastname,
                    employeeCode: item.emp_sap_id,
                    designation: item.job_title,
                    department: item.department,
                    lastWorkingDay: dayjs(item.last_working_day).format("DD-MM-YYYY"),
                    reqReleaseDate: dayjs(item.request_release_date).format("DD-MM-YYYY"),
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

    /*   useEffect(() => {
          const fetchCounter = async () => {
              try {
                  const tokenData = localStorage.getItem('tokenData')
                  const parsedData = JSON.parse(tokenData);
                  let userID = parsedData.username;
                  const response = await axios.post('/api/self-service/resignation/approval/resignation-counter', { userID: userID });
  
                  if (response.data.length > 0) {
                      setApplicationCounter(response.data[0]);
                  }
  
  
  
  
              } catch (error) {
                  console.error('Error fetching Job Applicant:', error);
              } finally {
                  setLoading(false)
              }
          };
  
          fetchCounter();
  
      }, []); */



    if (loading) {
        return <Loader />
    }


    return <ResignList rows={applicants} />

    // return <ResignList rows={applicants} counterList={applicationCounter} />
}

export default ResignPage;
