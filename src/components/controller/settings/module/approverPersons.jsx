'use client'
import { useState, useEffect } from 'react'

import axios from 'axios'

import ApprovalPersonEdit from '@/views/settings/module/editapprovalPersons'
import Loader from '@/components/loder'

const ApproverPersonForm = ({ moduleID }) => {
    const [approverNumbersData, setApproverNumbersData] = useState([]);
    const [ModuleData, setModuleData] = useState([]);
    const [EmpTypes, setEmpTypes] = useState([]);
    const [loading, setLoading] = useState(false)
    const [allDataLoaded, setAllDataLoaded] = useState(false);
    const [SparshCatData, setSparshCatData] = useState([]);

    useEffect(() => {
        const fetchApprover = async () => {
            try {
                setLoading(true)
                const response = await axios.post('/api/settings/module/get-approver-persons', { id: moduleID });
                const { approvalLevels, EmpTypes, ModuleData, SparshCategoryData } = response.data;

                setApproverNumbersData(approvalLevels);
                setModuleData(ModuleData);
                setSparshCatData(SparshCategoryData);
                setEmpTypes(EmpTypes);
                setAllDataLoaded(true);

            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setAllDataLoaded(true);
                setLoading(false)
            }
        };

        fetchApprover();

    }, [moduleID]);

    if (loading) {
        return <Loader />
    }


    return (<ApprovalPersonEdit
        moduleID={moduleID}
        approverNumbersData={approverNumbersData}
        ModuleData={ModuleData}
        EmpTypes={EmpTypes}
        SparshCatData={SparshCatData}
    />)


}

export default ApproverPersonForm
