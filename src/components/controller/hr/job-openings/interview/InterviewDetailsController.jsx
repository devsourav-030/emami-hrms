'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/HR/DetailsView'
import Loader from '@components/loder'


const Positions = ({ jobId, interviewID }) => {
    const [loading, setLoading] = useState(false)
    const [jobLists, setjobLists] = useState([]);
    const [interViewers, setinterViewers] = useState([]);
    const [candidates, setcandidates] = useState([]);
    const [interviewData, setinterviewData] = useState([]);

    useEffect(() => {
        const fetchOpenings = async () => {
            try {

                const response = await axios.post('/api/recruitment/openings/interview/HR/view-details', { jobID: jobId, interviewID: interviewID });

                if (response.data.success) {
                    setinterviewData(response.data.InterviewData);

                    const jobMapp = Array.isArray(response.data.jobData)
                        ? response.data.jobData.map(item => ({
                            id: item.id,
                            label: `${item.vacancyno} (${item.job_title})`
                        }))
                        : []

                    setjobLists(jobMapp);

                    const mappedData = Array.isArray(response.data.employeeLists)
                        ? response.data.employeeLists.map(item => ({
                            id: item.emp_sap_id,
                            label: `${item.prefix} ${item.firstname} ${item.lastname} (${item.emp_sap_id})`
                        }))
                        : []

                    setinterViewers(mappedData);

                    const mappedCandidate = Array.isArray(response.data.candidateData)
                        ? response.data.candidateData.map(citem => ({
                            id: citem.candidate_id,
                            label: `${citem.prefix} ${citem.firstname} ${citem.lastname}`
                        }))
                        : []

                    setcandidates(mappedCandidate);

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

    if (loading || jobLists.length < 1 || interViewers.length < 1 || candidates.length < 1 || interviewData.length < 1) {
        return <Loader />
    }


    return <Openings jobLists={jobLists} interViewers={interViewers} candidateList={candidates} interviewData={interviewData} />
}

export default Positions
