'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios';

import TravelExpenses from "@/views/self-service/travel-expense/view-travelling-expense-form";

import Loader from '@components/loder'


const TravelExpensesViewPage = ({ travell_exp_id }) => {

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
    const [journyModes, setjournyModes] = useState([]);
    const [subModeOprtions, setsubModeOprtions] = useState([]);
    const [outOfPocket, setOutOfPoket] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/self-service/travelling-expenses/view-details', { id: appid });
                console.log(response.data);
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
                    setOutOfPoket(response.data.outOfPocketData);

                    const mappedData = Array.isArray(response.data.journyModeData)
                        ? response.data.journyModeData.map(item => ({
                            id: item.jour_type_id,
                            parrent_id: item.parrent_id,
                            label: item.journy_type_name
                        }))
                        : []

                    setjournyModes(mappedData);

                    const mappedData2 = Array.isArray(response.data.journyModeSubData)
                        ? response.data.journyModeSubData.map(item => ({
                            id: item.jour_type_id,
                            ta_per_km: item.ta_per_km,
                            label: item.journy_type_name
                        }))
                        : []

                    setsubModeOprtions(mappedData2);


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


    return <TravelExpenses
        applicationDeteils={applicationDeteils}
        travelDetailsData={travelDetails}
        travelDetailsFilesData={travelDetailsFiles}
        boardingLodgingData={boardingLodging}
        boardingLodgingFilesData={boardingLodgingFiles}
        conveyanceData={conveyance}
        conveyanceFilesData={conveyanceFiles}
        miscellaneousData={miscellaneous}
        miscellaneousFilesData={miscellaneousFiles}
        approvalHistory={approvalHistory}
        journyModes={journyModes}
        subModeDataOprtions={subModeOprtions}
        outOfPocketData={outOfPocket}
    />
}

export default TravelExpensesViewPage;
