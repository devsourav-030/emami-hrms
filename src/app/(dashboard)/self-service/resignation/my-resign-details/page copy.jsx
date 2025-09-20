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
    const [steps, setSteps] = useState([]);
    const [validationRules, setValidationRules] = useState([]);
    const preFixSteps = ['Approval Request Sent', 'Dept. Head Approval', 'HR Approval', 'CEO Approval'];
    let InitStep = ['Approval Request Sent'];
    let InitRules = [1];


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

    useEffect(() => {
        const fetchSteps = async () => {
            try {
                const response = await axios.post('/api/self-service/resignation/get-step-progress', { id: appid });

                if (response.data.length > 0) {
                    console.log(response.data[0]);

                    const rules = response.data.map((row, index) => {


                        //console.log(row.is_approved);
                        InitStep.push(preFixSteps[index]);
                        InitRules.push(row.is_approved);

                        /*  switch (row.is_approved) {
                             case 0: return 0; // Not Approved
                             case 1: return 1; // Approved
                             case 2: return 2; // Rejected
                             case 4: return 3; // In Progress
                             default: return -1; // Unknown status
                         } */
                        index++;
                    });

                    setSteps(InitStep);
                    setValidationRules(InitRules);
                } else {

                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchSteps();

    }, [appid]);

    console.log(steps);
    console.log(validationRules);


    if (loading) {
        return <Loader />
    }

    return <ResignForm applicationDeteils={applicationDeteils} nodata={nodata} userType={userType} />


}

export default ResignFormPage;
