'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import SparshForm from "@/views/self-service/advance-requisition/view-advance-requisition-form";

import Loader from '@components/loder'


const SparshFormViewPage = ({ advid }) => {
    const appid = advid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [medicalFiles, setMedicalFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);
    const [advanceTypes, setadvanceTypes] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/advance-requisition/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);
                    setApprovalHistory(response.data.approvalHistory);

                    const mappedData = Array.isArray(response.data.advanceTypes)
                        ? response.data.advanceTypes.map(item => ({
                            id: item.adv_type_id,
                            label: item.type_name
                        }))
                        : []

                    setadvanceTypes(mappedData);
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


    return <SparshForm applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} advanceTypes={advanceTypes} />
}

export default SparshFormViewPage;
