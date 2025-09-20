'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import MedicalForm from "@/views/self-service/travel-expense/approval/view-details";

import Loader from '@components/loder'


const MedicalFormViewPage = ({ travell_exp_id, approval_id }) => {

    const appid = travell_exp_id;
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [travelDetails, settravelDetails] = useState([]);
    const [travelDetailsFiles, settravelDetailsFiles] = useState([]);
    const [boardingLodging, setboardingLodging] = useState([]);
    const [boardingLodgingFiles, setboardingLodgingFiles] = useState([]);
    const [conveyance, setconveyance] = useState([]);
    const [conveyanceFiles, setconveyanceFiles] = useState([]);
    const [miscellaneous, setmiscellaneous] = useState([]);
    const [miscellaneousFiles, setmiscellaneousFiles] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/travelling-expenses/view-details', { id: appid });

                if (response.data.success) {
                    setApplicantDetails(response.data.reimbursementDetails);

                    settravelDetails(response.data.travelDetails);
                    settravelDetailsFiles(response.data.travelDetailsFiles);

                    setboardingLodging(response.data.boardingLodging);
                    setboardingLodgingFiles(response.data.boardingLodgingFiles);

                    setconveyance(response.data.conveyance);
                    setconveyanceFiles(response.data.conveyanceFiles);

                    setmiscellaneous(response.data.miscellaneous);
                    setmiscellaneousFiles(response.data.miscellaneousFiles);


                    setApprovalHistory(response.data.approvalHistory);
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


    return <MedicalForm applicationDeteils={applicationDeteils}
        travelDetailsData={travelDetails}
        travelDetailsFilesData={travelDetailsFiles}
        boardingLodgingData={boardingLodging}
        boardingLodgingFilesData={boardingLodgingFiles}
        conveyanceData={conveyance}
        conveyanceFilesData={conveyanceFiles}
        miscellaneousData={miscellaneous}
        miscellaneousFilesData={miscellaneousFiles}
        approvalHistory={approvalHistory} approval_id={approval_id} />
}

export default MedicalFormViewPage;
