'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/self-service/resignation/approval/FormDetails";

import Loader from '@components/loder'


const ResignFormPage = ({ reg_id, approval_id }) => {
    const appid = reg_id;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [resignationFiles, setresignationFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [loading, setLoading] = useState(true)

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
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading) {
        return <Loader />
    }



    return <ResignForm applicationDeteils={applicationDeteils} resignationFiles={resignationFiles} approvalHistory={approvalHistory} approval_id={approval_id} />


}

export default ResignFormPage;
