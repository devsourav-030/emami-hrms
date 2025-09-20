'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/self-service/vehicle-requirement/approval/view-details";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ vhrid, approval_id }) => {

    const appid = vhrid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [vehicleTypes, setvehicleTypes] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {

                const response = await axios.post('/api/self-service/vehicle-requirement/view-details', { id: appid });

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

    }, [appid]);

    if (loading || nodata) {
        return <Loader />
    }



    return <MedicalForm applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} approval_id={approval_id} vehicleTypes={vehicleTypes} />
}

export default MedicalFormViewPage;
