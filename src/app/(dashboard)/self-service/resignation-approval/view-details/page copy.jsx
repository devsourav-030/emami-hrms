'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/self-service/resignation/approval-pending/FormDetails";

import Loader from '@components/loder'

import { decode } from '@configs/encryption'

const ResignFormPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const userType = searchParams.get('userType');
    const appid = decode(encryptedAppId)
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [uperAccesser, setuperAccesser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [accesserType, setAccesserType] = useState('');
    const [allDataLoaded, setAllDataLoaded] = useState(false);


    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/resignation/approval/view-resignation', { id: appid });

                if (response.data.length > 0) {
                    setApplicantDetails(response.data[0]);
                    setAllDataLoaded(true);
                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setAllDataLoaded(true);
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);


    useEffect(() => {
        const fetchAccesser = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData');
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const branchHr = parsedData.userHrBranchHead;
                const hrHead = parsedData.userHrHead;
                const selfReportUser = parsedData.userReportingSAPEmpId;
                const ceoUser = parsedData.userCEO;
                const plantHead = parsedData.userPlantHead;

                let userIDs = null;

                // Logic to decide userIDs
                if (username !== ceoUser && username !== hrHead && username !== branchHr && username !== plantHead) {
                    userIDs = hrHead;
                    setAccesserType('RU');
                } else if (username === hrHead) {
                    userIDs = plantHead + ',' + ceoUser;
                    setAccesserType('HR');
                } else if (username === ceoUser || username === plantHead) {
                    userIDs = "";
                    setAccesserType('CEO');
                } else {
                    // Fallback logic if needed
                    setAccesserType('NA');
                    userIDs = null;
                }

                // Skip API call if no userIDs are set
                if (userIDs === null) {
                    setuperAccesser([]);
                    setLoading(false);

                    return;
                }

                const response = await axios.post('/api/hr/employee/get-super-accesser', { userIDs: userIDs });

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.emp_sap_id,
                        label: item.firstname + ' ' + item.lastname + ' (' + item.emp_sap_id + ')',
                    }))
                    : [];

                setuperAccesser(mappedData);

            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAccesser();
    }, [appid]);



    if (loading || !allDataLoaded) {
        return <Loader />
    }

    return <ResignForm applicationDeteils={applicationDeteils} accesser={uperAccesser} accesserType={accesserType} />


};

export default ResignFormPage;
