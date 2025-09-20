'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'
import dayjs from 'dayjs';

import Loader from '@components/loder';

import PmsReport from '@views/hr/appraisal/report/HRBellcurveForm'

const PmsReportPage = () => {
    const [FYY, setFYY] = useState([]);
    const [Bunits, setBunits] = useState([]);
    const [department, setdepartment] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = JSON.parse(localStorage.getItem('tokenData'))
    const user = token.username

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/pms-hr-report-init')

                if (response.data.status == '200') {
                    const mappedData = Array.isArray(response.data.FYY)
                        ? response.data.FYY.map(item => ({
                            id: item.financial_year,
                            label: item.financial_year,
                        }))
                        : []

                    setFYY(mappedData)

                    const mappedData2 = Array.isArray(response.data.Bunits)
                        ? response.data.Bunits.map(item => ({
                            id: item.bid,
                            label: item.bunit_name,
                        }))
                        : []

                    const updatedData = [{ id: '0', label: 'ALL' }, ...mappedData2];

                    setBunits(updatedData)

                    const mappedData3 = Array.isArray(response.data.Departments)
                        ? response.data.Departments.map(item => ({
                            id: item.id,
                            label: item.deptname,
                        }))
                        : []

                    const updatedData2 = [{ id: '0', label: 'ALL' }, ...mappedData3];

                    setdepartment(updatedData2)


                } else if (response.data.status == 400) {
                    alert("No active Apprisal found.");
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

        fetchUserList()


    }, [])


    if (loading || FYY.length < 1 || Bunits.length < 1) {
        return <Loader />
    }



    return <PmsReport
        FYY={FYY}
        Bunits={Bunits}
        department={department}

    />
}

export default PmsReportPage
