'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/DetailsView'
import Loader from '@components/loder'


const Positions = ({ candidate_id, interview_shedule_id, jobID, interview_id }) => {
    const [loading, setLoading] = useState(false)
    const [jobData, setjobData] = useState([]);
    const [interviewData, setinterviewData] = useState([]);
    const [candidateData, setcandidateData] = useState([]);
    const [interviewSheduleData, setinterviewSheduleData] = useState([]);

    useEffect(() => {
        const fetchOpenings = async () => {
            try {

                const response = await axios.post('/api/recruitment/openings/interview/my-interview-details', { jobID: jobID, interviewID: interview_id, interview_shedule_id: interview_shedule_id, candidate_id: candidate_id });

                if (response.data.success) {
                    setjobData(response.data.jobData);
                    setinterviewData(response.data.InterviewData);
                    setcandidateData(response.data.candidateData);
                    setinterviewSheduleData(response.data.InterviewSheduleData);
                } else {

                }

            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

    }, []);

    if (loading || jobData.length < 1 || interviewData.length < 1 || candidateData.length < 1 || interviewSheduleData.length < 1) {
        return <Loader />
    }


    return <Openings jobData={jobData} interviewData={interviewData} candidateData={candidateData} interviewSheduleData={interviewSheduleData} />
}

export default Positions
