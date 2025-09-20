'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/hr/resignation/ViewDetails";

import Loader from '@components/loder'

const ResignFormPage = ({ reg_id }) => {
    const appid = reg_id
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [resignationFiles, setresignationFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const [allDataLoaded, setAllDataLoaded] = useState(false);


    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/resignation/view-resignation', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.applicationData);
                    setresignationFiles(response.data.resignationFiles);
                    setApprovalHistory(response.data.approvalHistory);
                } else {
                    setNodata(true);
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






    if (loading) {
        return <Loader />
    }

    return <ResignForm applicationDeteils={applicationDeteils} resignationFiles={resignationFiles} approvalHistory={approvalHistory} />


};

export default ResignFormPage;
