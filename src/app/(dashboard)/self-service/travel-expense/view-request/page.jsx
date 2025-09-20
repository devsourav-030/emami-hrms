'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/self-service/travel-expense/view-travelling-expense-form";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ travell_exp_id }) => {

    const appid = travell_exp_id;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [travelDetails, settravelDetails] = useState([]);
    const [boardingLodging, setboardingLodging] = useState([]);
    const [conveyance, setconveyance] = useState([]);
    const [miscellaneous, setmiscellaneous] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/travelling-expenses/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);
                    settravelDetails(response.data.travelDetails);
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


    return <MedicalForm applicationDeteils={applicationDeteils} medicalFiles={medicalFiles} approvalHistory={approvalHistory} />
}

export default MedicalFormViewPage;
