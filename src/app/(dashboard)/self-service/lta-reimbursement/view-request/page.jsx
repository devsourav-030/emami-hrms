'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import LtaForm from "@/views/self-service/lta-reimbursement/view-lta-reimbursement-form";
import Loader from '@components/loder'

const LtaFormViewPage = ({ ltaid }) => {
    const appid = ltaid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [LtaFiles, setLtaFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);


    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/lta-reimbursement/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.ltaDetails);
                    setLtaFiles(response.data.LtaFiles);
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

    if (loading) {
        return <Loader />
    }


    return <LtaForm applicationDeteils={applicationDeteils} LtaFiles={LtaFiles} approvalHistory={approvalHistory} />
}

export default LtaFormViewPage;
