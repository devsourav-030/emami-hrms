'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/self-service/change-quarter-request/approval/view-details";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ qalterid, approval_id }) => {
    const appid = qalterid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)

    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {

                const response = await axios.post('/api/self-service/change-quarter-request/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);
                    setApprovalHistory(response.data.approvalHistory);
                } else {
                    setNodata(true);
                }

                //setApplicantDetails(response.data[0]);

            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading || nodata) {
        return <Loader />
    }


    return <MedicalForm applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} approval_id={approval_id} />
}

export default MedicalFormViewPage;
