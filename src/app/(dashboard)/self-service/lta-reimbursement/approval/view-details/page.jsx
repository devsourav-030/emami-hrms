'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/self-service/lta-reimbursement/approval/view-details";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ ltaid, approval_id }) => {

    const appid = ltaid;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [LtaFiles, setLtaFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [Families, setFamilies] = useState([]);
    const [selectedFamilies, setselectedFamilies] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/lta-reimbursement/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.ltaDetails);
                    setLtaFiles(response.data.LtaFiles);
                    setApprovalHistory(response.data.approvalHistory);


                    // make family DATA
                    const mappedFamily = [
                        { id: 0, label: `${response.data.ltaDetails[0].prefix} ${response.data.ltaDetails[0].firstname} ${response.data.ltaDetails[0].lastname} (SELF)` }, // Add this object before mapping
                        ...(
                            Array.isArray(response.data.Families)
                                ? response.data.Families.map(item => ({
                                    id: item.fid,
                                    label: `${item.family_name} (${item.relation_name})`
                                }))
                                : []
                        )
                    ];

                    setFamilies(mappedFamily) // Ensure rows is set to an array

                    // make family SELECTED
                    const fids = response.data.selectedFamilies.map(family => family.fid);

                    setselectedFamilies([0, ...fids]);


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

    if (loading) {
        return <Loader />
    }


    return <MedicalForm applicationDeteils={applicationDeteils} LtaFiles={LtaFiles} approvalHistory={approvalHistory} approval_id={approval_id} Families={Families} myselectedFamilies={selectedFamilies} />
}

export default MedicalFormViewPage;
