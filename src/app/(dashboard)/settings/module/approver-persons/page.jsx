'use client'
import { useState, useEffect } from 'react'

import { useSearchParams, useRouter } from 'next/navigation';

import axios from 'axios'

import { decode } from '@configs/encryption'
import ApprovalPersonAdd from '@/views/settings/module/addapprovalpersons'
import ApprovalPersonEdit from '@/views/settings/module/editapprovalPersons'

import Loader from '@/components/loder'

const ApproverPersonForm = ({ moduleID }) => {
    const router = useRouter()

    // const searchParams = useSearchParams();
    // const encryptedAppId = searchParams.get('moduleID');
    // const moduleID = decode(encryptedAppId);
    const [businessUnits, setBusinessUnits] = useState([]);
    const [approverNumbersData, setApproverNumbersData] = useState([]);
    const [AccesserData, setAccesserData] = useState([]);
    const [Employees, setEmployees] = useState([]);
    const [AccesserCounter, setAccesserCounter] = useState(0);
    const [loading, setLoading] = useState(false)
    const [allDataLoaded, setAllDataLoaded] = useState(false);

    useEffect(() => {
        const fetchApprover = async () => {
            try {
                const response = await axios.post('/api/settings/module/get-approver-persons', { id: moduleID });
                const { approvalLevels, approvalAccess, businessUnits, Employees } = response.data;

                if (approvalLevels.length > 0) {
                    if (approvalAccess.length > 0) {
                        setApproverNumbersData(approvalLevels);
                        setAccesserData(approvalAccess);
                        setBusinessUnits(businessUnits);
                        setEmployees(Employees);
                        setAccesserCounter(approvalAccess.length);
                        setAllDataLoaded(true);
                    } else {
                        setApproverNumbersData(approvalLevels);
                        setBusinessUnits(businessUnits);
                        setEmployees(Employees);
                        setAccesserCounter(0);
                        setAllDataLoaded(true);
                    }
                } else {
                    // send to module page
                    // router.push('/settings/module/')
                    //window.location.reload();
                    handleClose();
                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setAllDataLoaded(true);
                setLoading(false)
            }
        };

        fetchApprover();

    }, [moduleID]);

    if (loading || !allDataLoaded) {
        return <Loader />
    }

    if (AccesserCounter > 0) {
        return (<ApprovalPersonEdit
            moduleID={moduleID}
            businessUnits={businessUnits}
            approverNumbersData={approverNumbersData}
            AccesserData={AccesserData}
            Employees={Employees}
        />)
    } else {
        return (<ApprovalPersonAdd
            moduleID={moduleID}
            businessUnits={businessUnits}
            approverNumbersData={approverNumbersData}
            Employees={Employees}
        />)
    }

}

export default ApproverPersonForm
