'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import SparshForm from "@/views/self-service/sparsh/view-sparsh-form";

import Loader from '@components/loder'


const SparshFormViewPage = ({ sid }) => {
    const appid = sid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [sparshCategories, setsparshCateGory] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/sparsh/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);
                    setApprovalHistory(response.data.approvalHistory);


                    const mappedData = Array.isArray(response.data.sparshCategories)
                        ? response.data.sparshCategories.map(item => ({
                            id: item.scatid,
                            label: item.cat_name
                        }))
                        : []

                    setsparshCateGory(mappedData);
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


    return <SparshForm applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} sparshCategories={sparshCategories} />
}

export default SparshFormViewPage;
