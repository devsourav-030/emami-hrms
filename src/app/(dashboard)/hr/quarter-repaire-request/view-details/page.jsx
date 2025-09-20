'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/hr/quarter-repaire-request/view-details";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ qrid }) => {

    const appid = qrid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [medicalFiles, setMedicalFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);
    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/quarter-repaire-request/view-details', { id: appid });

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

        const getQuaterIssueCodes = async () => {
            try {
                setLoading(true);

                const response = await axios.get('/api/quarter-repaire-list')
                const branches = response.data

                // Map the response to the format expected by Autocomplete (label: 'Branch Name')
                const formattedBranches = branches.map(branch => ({
                    label: branch.repaire_name,
                    id: branch.repid
                }))

                setIssues(formattedBranches);
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchApplicants();
        getQuaterIssueCodes

    }, [appid]);

    if (loading) {
        return <Loader />
    }


    return <MedicalForm applicationDeteils={applicationDeteils} medicalFiles={medicalFiles} approvalHistory={approvalHistory} issueList={issues} />
}

export default MedicalFormViewPage;
