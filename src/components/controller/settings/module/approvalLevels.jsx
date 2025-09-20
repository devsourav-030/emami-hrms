'use client'
import { useState, useEffect } from 'react'

import axios from 'axios'

import ApprovalLevelEdit from '@/views/settings/module/editapprovalnumber'
import Loader from '@/components/loder'

const ApprovalForm = ({ moduleID }) => {
    const [approverNumbersData, setApproverNumbersData] = useState([]);
    const [loading, setLoading] = useState(false)
    const [allDataLoaded, setAllDataLoaded] = useState(false);
    const [ModuleData, setModuleData] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                setLoading(true)
                const response = await axios.post('/api/settings/module/get-apprval-numbers', { id: moduleID });
                const { approvalNumbers, ModuleData } = response.data;

                if (ModuleData.length > 0) {


                    setApproverNumbersData(approvalNumbers);
                    setModuleData(ModuleData);
                    setLoading(false)
                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [moduleID]);

    if (loading) {
        return <Loader />
    }

    return (<ApprovalLevelEdit
        moduleID={moduleID}
        approverNumbersData={approverNumbersData}
        ModuleData={ModuleData}
    />)

}

export default ApprovalForm
