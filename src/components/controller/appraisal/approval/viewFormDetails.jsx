'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import Loader from '@components/loder';

import ApprisalForm from '@/views/appraisal/approval/FormDetailsHeader'

const ApprisalFormPage = ({ appid, ApprovalID }) => {

    const [userDetails, setuserDetails] = useState([]);
    const [apprisalConfigs, setapprisalConfigs] = useState([]);
    const [rattings, setRattings] = useState([]);
    const [applicationDetails, setapplicationDetails] = useState([]);
    const [sectionA, setsectionA] = useState([]);
    const [sectionBOne, setsectionBOne] = useState([]);
    const [sectionBTImp, setsectionBTImp] = useState([]);
    const [sectionBTStr, setsectionBTStr] = useState([]);
    const [sectionC, setsectionC] = useState([]);
    const [sectionD, setsectionD] = useState([]);
    const [approvalHistory, setapprovalHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [oldrattings, setoldRattings] = useState([]);
    const [nextFy, setnextFy] = useState('');
    const [oneLastFy, setoneLastFy] = useState('');
    const [towLastFy, settowLastFy] = useState('');
    const [threeLastFy, setthreeLastFy] = useState('');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/view-details', {
                    id: appid,
                })

                if (response.data.success) {
                    setapplicationDetails(response.data.itemDetails[0])
                    setsectionA(response.data.sectionA);
                    setsectionBOne(response.data.sectionBOne);
                    setsectionBTImp(response.data.sectionBTImp);
                    setsectionBTStr(response.data.sectionBTStr);
                    setsectionC(response.data.sectionC);
                    setsectionD(response.data.sectionD);
                    setuserDetails(response.data.employeeDetails[0])
                    setapprisalConfigs(response.data.apprisalConfig[0])
                    setRattings(response.data.rattings);
                    setapprovalHistory(response.data.approvalHistory);
                    setnextFy(response.data.nextFY)
                    setoneLastFy(response.data.oneBackFY)
                    settowLastFy(response.data.twoBackFY)
                    setthreeLastFy(response.data.threeBackFY)

                    const mappedData = Array.isArray(response.data.lastYearPerfomance)
                        ? response.data.lastYearPerfomance.map(item => ({
                            id: item.eaid,
                            financial_year: item.financial_year,
                            rating: item.rating,
                        }))
                        : []

                    setoldRattings(mappedData)
                }


            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        fetchDetails()
    }, [appid])




    if (loading || userDetails.length < 1 || rattings.length < 1 || apprisalConfigs.length < 1 || applicationDetails.length < 1 || sectionA.length < 1) {
        return <Loader />
    }

    return <ApprisalForm

        userDetails={userDetails}
        apprisalConfigs={apprisalConfigs}
        rattings={rattings}
        applicationDetails={applicationDetails}
        sectionAData={sectionA}
        sectionBOneData={sectionBOne}
        sectionBTImpData={sectionBTImp}
        sectionBTStrData={sectionBTStr}
        sectionCData={sectionC}
        sectionDData={sectionD}
        approvalHistory={approvalHistory}
        ApprovalID={ApprovalID}
        oldrattings={oldrattings}
        nextFy={nextFy}
        oneLastFy={oneLastFy}
        towLastFy={towLastFy}
        threeLastFy={threeLastFy}
    />
}

export default ApprisalFormPage
