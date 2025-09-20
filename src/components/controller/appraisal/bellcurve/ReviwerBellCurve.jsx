'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import Loader from '@components/loder';

import BellCurvePage from '@/views/appraisal/bellCurve'; // adjust path if needed

const AppraisalRatingPage = ({ business_unit, department, financial_year }) => {
    const [totalUserCount, settotalUserCount] = useState(0);
    const [apprisalData, setApprisalData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const userBusinessUnitId = token.userBusinessUnitId
        const session = localStorage.getItem("successmsg");

        const getBellcurve = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/reviewerBellcurve', {
                    userId: user, userBusinessUnitId: userBusinessUnitId, department: department, financial_year: financial_year
                })

                if (response.data.success === true) {
                    settotalUserCount(response.data.apprisal_user_count);
                    setApprisalData(response.data.apprisalData);
                }






            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        getBellcurve()
    }, [])

    if (loading) {
        return <Loader />
    }

    if (totalUserCount == '0') {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">No Appraisal Data Available</h1>
                    <p className="text-gray-600">Or you have no apprise.</p>
                </div>
            </div>
        );
    }



    return (

        <BellCurvePage
            totalUserCount={totalUserCount}
            apprisalData={apprisalData}
        />

    );
};

export default AppraisalRatingPage;
