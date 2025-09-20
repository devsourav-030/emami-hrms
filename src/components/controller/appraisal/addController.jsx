'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'
import dayjs from 'dayjs';

import Loader from '@components/loder';

import ApprisalForm from '@/views/appraisal/addForm'

const ApprisalFormPage = () => {
    const [userDetails, setuserDetails] = useState([]);
    const [apprisalConfigs, setapprisalConfigs] = useState([]);
    const [rattings, setRattings] = useState([]);
    const [oldrattings, setoldRattings] = useState([]);
    const [nextFy, setnextFy] = useState('');
    const [oneLastFy, setoneLastFy] = useState('');
    const [towLastFy, settowLastFy] = useState('');
    const [threeLastFy, setthreeLastFy] = useState('');
    const [LastKra, setLastKra] = useState([]);
    const [DraftsectionA, setDraftsectionA] = useState([]);
    const [DraftsectionBOne, setDraftsectionBOne] = useState([]);
    const [DraftsectionBTImp, setDraftsectionBTImp] = useState([]);
    const [DraftsectionBTStr, setDraftsectionBTStr] = useState([]);
    const [DraftsectionC, setDraftsectionC] = useState([]);
    const [DraftsectionD, setDraftsectionD] = useState([]);
    const [currentDraftID, setcurrentDraftID] = useState();


    const [loading, setLoading] = useState(false);
    const token = JSON.parse(localStorage.getItem('tokenData'))
    const user = token.username

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const userPMSEligible = token.userPMSEligible

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/new-apprisal-credencials', {
                    userID: user,
                })

                if (response.data.status == '200') {
                    setuserDetails(response.data.emplyeeDetails[0])
                    setapprisalConfigs(response.data.currentApprisal[0])

                    setRattings(response.data.rettings)
                    setnextFy(response.data.nextFY)
                    setoneLastFy(response.data.oneBackFY)
                    settowLastFy(response.data.twoBackFY)
                    setthreeLastFy(response.data.threeBackFY)
                    setLastKra(response.data.lastKRA);
                    setDraftsectionA(response.data.DraftsectionA);
                    setDraftsectionBOne(response.data.DraftsectionBOne);
                    setDraftsectionBTImp(response.data.DraftsectionBTImp);
                    setDraftsectionBTStr(response.data.DraftsectionBTStr);
                    setDraftsectionC(response.data.DraftsectionC);
                    setDraftsectionD(response.data.DraftsectionD);
                    setcurrentDraftID(response.data.currentDraftID);


                    const mappedData = Array.isArray(response.data.lastYearPerfomance)
                        ? response.data.lastYearPerfomance.map(item => ({
                            id: item.eaid,
                            financial_year: item.financial_year,
                            rating: item.rating,
                        }))
                        : []

                    setoldRattings(mappedData)
                } else if (response.data.status == 400) {
                    alert("No active Appraisal found.");
                    window.history.back();

                    return;
                }




            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        if (userPMSEligible == '1') {
            fetchUserList()
        } else {
            alert("You have not eligible for Appraisal.");
            window.history.back();
        }






    }, [])


    if (loading || userDetails.length < 1 || rattings.length < 1 || apprisalConfigs.length < 1) {
        return <Loader />
    }



    return <ApprisalForm
        userDetails={userDetails}
        apprisalConfigs={apprisalConfigs}
        rattings={rattings}
        oldrattings={oldrattings}
        nextFy={nextFy}
        oneLastFy={oneLastFy}
        towLastFy={towLastFy}
        threeLastFy={threeLastFy}
        LastKra={LastKra}
        DraftsectionA={DraftsectionA}
        DraftsectionBOne={DraftsectionBOne}
        DraftsectionBTImp={DraftsectionBTImp}
        DraftsectionBTStr={DraftsectionBTStr}
        DraftsectionC={DraftsectionC}
        DraftsectionD={DraftsectionD}
        currentDraftID={currentDraftID}
    />
}

export default ApprisalFormPage
