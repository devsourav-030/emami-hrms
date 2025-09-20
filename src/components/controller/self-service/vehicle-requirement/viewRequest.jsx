'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import SparshForm from "@/views/self-service/vehicle-requirement/view-vehicle-requirement";

import Loader from '@components/loder'


const SparshFormViewPage = ({ vhrid }) => {

    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [vehicleTypes, setvehicleTypes] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);
    const [Employees, setEmployees] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/vehicle-requirement/view-details', { id: vhrid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);
                    setApprovalHistory(response.data.approvalHistory);

                    const mappedData = Array.isArray(response.data.vehicleTypes)
                        ? response.data.vehicleTypes.map(item => ({
                            id: item.vehicle_type_id,
                            label: item.vehicle_type
                        }))
                        : []

                    setvehicleTypes(mappedData);

                    const mappedData2 = Array.isArray(response.data.employeeList)
                        ? response.data.employeeList.map(item => ({
                            id: item.emp_sap_id,
                            label: `${item.prefix} ${item.firstname} ${item.lastname}(${item.emp_sap_id})`
                        }))
                        : []

                    setEmployees(mappedData2);
                } else {
                    setNodata(true);
                }

                //setApplicantDetails(response.data[0]);

            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [vhrid]);

    if (loading) {
        return <Loader />
    }


    return <SparshForm applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} vehicleTypes={vehicleTypes} Employees={Employees} />
}

export default SparshFormViewPage;
