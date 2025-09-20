'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/self-service/resignation/ResignFormDetails";

import Loader from '@components/loder'

import { decode } from '@configs/encryption'

const ResignFormPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const userType = searchParams.get('userType');
    const appid = decode(encryptedAppId);
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [nodata, setNodata] = useState(false);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/resignation/view-resignation', { id: appid });

                if (response.data.length > 0) {
                    setApplicantDetails(response.data[0]);
                } else {
                    setNodata(true);
                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading) {
        return <Loader />
    }

    return <ResignForm applicationDeteils={applicationDeteils} nodata={nodata} userType={userType} />


}

export default ResignFormPage;
