'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Appraisal from "@/views/settings/appraisal/addApprisal";

const AppraisalPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [apprisalMods, setapprisalMods] = useState([]);
    const [apprisalAccesser, setapprisalAccesser] = useState([]);
    const [employees, setemployees] = useState([]);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username

        //const session = localStorage.getItem("successmsg");



        const fetchApprisalAccesser = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/appraisal/get-apprisal-emptype')

                const jobAccesser = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.employee_type,
                        label: item.employee_type_name
                    }))
                    : []

                setapprisalAccesser(jobAccesser);

            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        const fetchApprisalMode = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/appraisal/get-parrent-apprisal-mode')

                const mapModes = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.apprisal_mode_id,
                        label: item.appraisal_name
                    }))
                    : []

                setapprisalMods(mapModes);
            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        const fetchEmployees = async () => {
            try {
                setLoading(true);
                const response = await axios.get('/api/hr/employee/employee-list')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.emp_sap_id,
                        label: `${item.prefix} ${item.firstname} ${item.lastname} (${item.emp_sap_id})`
                    }))
                    : []

                setemployees(mappedData);
            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        fetchApprisalAccesser()
        fetchApprisalMode()
        fetchEmployees()
    }, [])

    if (loading || apprisalMods.length < 0 || apprisalAccesser.length < 0 || employees.length < 0) {
        return <Loader />
    }


    return (
        <Appraisal apprisalMods={apprisalMods} apprisalAccesser={apprisalAccesser} employees={employees} />
    )
}

export default AppraisalPage;
