'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/index'
import Loader from '@components/loder'


const Positions = ({ jobID, candidateId, interviewId }) => {


    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            try {

                const response = await axios.post('/api/recruitment/openings/interview/list', { jobID: jobID, candidateId: candidateId });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.interview_id,
                    candidateName: `${item.canprefix} ${item.canfirstname} ${item.canlastname}`,
                    mobile: item.mobile,
                    interview_name: item.interview_name,
                    round: item.round,
                    interview_date_time: dayjs(item.interview_date_time).format('DD/MM/YYYY HH:mm:ss'),
                    interviewer: `${item.empprefix} ${item.empfirstname} ${item.emplastname}`,
                    interviewerID: item.emp_sap_id,
                    vacancyno: item.vacancyno,
                    requisitionStatus: item.status_name,
                    jobId: item.job_req_id,
                    candidateID: item.candidate_id,

                })) : [];

                setRows(mappedData);

            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

    }, []);

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }


    return <Openings rows={rows} candidateId={candidateId} jobID={jobID} />
}

export default Positions
