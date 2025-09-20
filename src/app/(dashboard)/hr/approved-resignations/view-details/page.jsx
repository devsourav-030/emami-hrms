'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/hr/resignation/ViewDetails";

import Loader from '@components/loder'

import { decode } from '@configs/encryption'

const ResignFormPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const appid = decode(encryptedAppId)
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true);

    const [allDataLoaded, setAllDataLoaded] = useState(false);


    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/resignation/approval/view-resignation', { id: appid });

                if (response.data.length > 0) {
                    setApplicantDetails(response.data[0]);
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






    if (loading || !allDataLoaded) {
        return <Loader />
    }

    return <ResignForm applicationDeteils={applicationDeteils} />


};

export default ResignFormPage;
