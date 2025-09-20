'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import QuarterAddForm from "@/views/self-service/quarter-repaire-request/QuarterRepaireForm";
import Loader from '@components/loder';

const QuarterAllotmentForm = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");


        const checkQualterAloted = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/usesr-quarter-aloatment', {
                    userId: user,
                })

                /*  if (response.data.length < 1) {
                     alert("You have not Alloted any Quarter");
                     window.history.back();
 
                     return;
                 } else {
                     setRows(response.data[0])
                 } */

            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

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

        checkQualterAloted()
        getQuaterIssueCodes()
    }, [])

    if (loading) {
        return <Loader />
    }


    return <QuarterAddForm ExistingQualter={rows} issueList={issues} />
}

export default QuarterAllotmentForm;
