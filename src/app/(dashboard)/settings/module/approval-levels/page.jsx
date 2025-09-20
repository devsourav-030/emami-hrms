'use client'
import { useState, useEffect } from 'react'

import { useSearchParams } from 'next/navigation';

import axios from 'axios'

import { decode } from '@configs/encryption'

// import ApprovalLevelAdd from '@/views/settings/module/addapprovalnumber'
import ApprovalLevelEdit from '@/views/settings/module/editapprovalnumber'

import Loader from '@/components/loder'

const ApprovalForm = ({ moduleID }) => {
    // const searchParams = useSearchParams();

    // const moduleID = searchParams.get('moduleID');
    // const encryptedAppId = searchParams.get('moduleID');
    // const userType = searchParams.get('userType');
    // const moduleID = decode(encryptedAppId);
    const [businessUnits, setBusinessUnits] = useState([]);
    const [approverNumbersData, setApproverNumbersData] = useState([]);
    const [approverResultCounter, setapproverResultCounter] = useState(0);
    const [loading, setLoading] = useState(false)
    const [allDataLoaded, setAllDataLoaded] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/settings/module/get-apprval-numbers', { id: moduleID });

                if (response.data.length > 0) {
                    setApproverNumbersData(response.data);
                    setAllDataLoaded(true);
                    setapproverResultCounter(response.data.length);
                } else {
                    setapproverResultCounter(0);
                    setAllDataLoaded(true);
                }
            } catch (error) {
                console.error('Error fetching Job Applicant:', error);
            } finally {
                setAllDataLoaded(true);
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [moduleID]);

    if (loading || !allDataLoaded) {
        return <Loader />
    }

    return (<ApprovalLevelEdit
        moduleID={moduleID}
        approverNumbersData={approverNumbersData}
    />)

    /*   if (approverResultCounter > 0) {
          return (<ApprovalLevelEdit
              moduleID={moduleID}
              businessUnits={businessUnits}
              approverNumbersData={approverNumbersData}
          />)
      } else {
          return (<ApprovalLevelAdd
              moduleID={moduleID}
              businessUnits={businessUnits}
          />)
      } */

}

export default ApprovalForm
