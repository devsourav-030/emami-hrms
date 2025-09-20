'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';


// Component Imports
import AddOpeningForm from '@/views/recruitment/openings/approval/ViewDetails'
import Loader from '@components/loder'

const AddOpeningFormView = ({ openingID, approval_id }) => {


    const [loading, setLoading] = useState(false)
    const [vacant, setVacant] = useState([])
    const [department, setDepartment] = useState([])
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);

    useEffect(() => {
        const fetchOpeningData = async () => {
            try {
                setLoading(true);
                const response = await axios.post('/api/recruitment/openings/view-details', { id: openingID });

                if (response.data.success) {
                    setApplicantDetails(response.data.applicationData);
                    setApprovalHistory(response.data.approvalHistory);

                    const formattedBranches = response.data.branches.map(branch => ({
                        label: branch.bunit_name,
                        id: branch.bid
                    }));

                    setVacant(formattedBranches);

                    const formattedDepartments = response.data.department.map(department => ({
                        label: department.deptname,
                        id: department.id
                    }));

                    setDepartment(formattedDepartments);
                }

            } catch (error) {
                console.error('Error fetching opening data:', error);
                setLoading(false);
            } finally {
                setLoading(false); // Set loading to false after data fetch
            }
        };

        fetchOpeningData();
    }, [openingID]);

    if (loading || applicationDeteils.length < 1 || vacant.length < 1 || department.length < 1) {
        return <Loader />
    }


    return <AddOpeningForm
        applicationDeteils={applicationDeteils}
        vacant={vacant}
        department={department}
        approvalHistory={approvalHistory}
        approval_id={approval_id}
    />
}

export default AddOpeningFormView
