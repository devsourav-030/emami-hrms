'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Appraisal from "@/views/settings/appraisal/ViewApprisal";

const AppraisalPage = ({ aprconid }) => {

    const [loading, setLoading] = useState(false);
    const [apprisalMods, setapprisalMods] = useState([]);
    const [apprisalSubMods, setapprisalSubMods] = useState([]);
    const [apprisalAccesser, setapprisalAccesser] = useState([]);
    const [itemDetails, setitemDetails] = useState([]);
    const [employees, setemployees] = useState([]);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username

        const fetchApprisalDetais = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/appraisal/view-details', { id: aprconid })

                if (response.data.success) {
                    setitemDetails(response.data.itemDetails);

                    const jobAccesser = Array.isArray(response.data.apprisalAccesser)
                        ? response.data.apprisalAccesser.map(item => ({
                            id: item.employee_type,
                            label: item.employee_type_name
                        }))
                        : []

                    setapprisalAccesser(jobAccesser);

                    const mapModes = Array.isArray(response.data.apprisalModes)
                        ? response.data.apprisalModes.map(item => ({
                            id: item.apprisal_mode_id,
                            label: item.appraisal_name
                        }))
                        : []

                    setapprisalMods(mapModes);

                    const mapsModes = Array.isArray(response.data.apprisalSubModes)
                        ? response.data.apprisalSubModes.map(item => ({
                            id: item.apprisal_mode_id,
                            label: item.appraisal_name
                        }))
                        : []

                    setapprisalSubMods(mapsModes);

                    const mappedData = Array.isArray(response.data.employees)
                        ? response.data.employees.map(item => ({
                            id: item.emp_sap_id,
                            label: `${item.prefix} ${item.firstname} ${item.lastname} (${item.emp_sap_id})`
                        }))
                        : []

                    setemployees(mappedData);

                }



            } catch (error) {
                setLoading(false);
                console.error('Error fetching :', error)
            } finally {
                setLoading(false)
            }
        }

        fetchApprisalDetais()
    }, [])

    if (loading || apprisalMods.length < 0 || apprisalAccesser.length < 0 || employees.length < 0 || apprisalSubMods.length < 0 || itemDetails.length < 1) {
        return <Loader />
    }


    return (
        <Appraisal apprisalMods={apprisalMods} apprisalAccesser={apprisalAccesser} employees={employees} apprisalSubMods={apprisalSubMods} aprconid={aprconid} itemDetails={itemDetails} />
    )
}

export default AppraisalPage;
