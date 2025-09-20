'use client'

import { useState, useEffect } from 'react';

import axios from 'axios';

import ViewOpenings from '@/views/recruitment/openings/ViewApplications'
import Loader from '@components/loder'

const CreatedTimeComponent = ({ createdTime }) => {
    // Parse the ISO date string into a Date object
    const date = new Date(createdTime);

    // Ensure it's a valid date
    if (isNaN(date)) {
        return 'Invalid Date';
    }

    // Format the date as "DD-MM-YYYY"
    const day = date.getUTCDate().toString().padStart(2, '0'); // Day (2 digits)
    const month = (date.getUTCMonth() + 1).toString().padStart(2, '0'); // Month (2 digits, 0-based)
    const year = date.getUTCFullYear(); // Year

    const formattedDate = `${day}-${month}-${year}`;
};


const ViewForm = ({ params }) => {
    const openingID = params?.id;
    const [rows, setRows] = useState([]);
    const [totalApplications, setTotalApplications] = useState(0);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const response = await axios.post('/api/recruitment/job-application-list', { id: openingID });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.id,
                    firstName: item.firstName,
                    lastName: item.lastName,
                    emailAddress: item.emailAddress,
                    phoneNo: item.phoneNo,
                    skillSet: item.skillSet,
                    uploadedCvFile: item.uploadedCvFile,
                    job_req_id: item.job_req_id,

                    //created_time: (item.created_time),
                    created_time: new Date(item.created_time).toISOString().slice(0, 10),
                })) : [];

                setRows(mappedData);

            } catch (error) {
                console.error('Error fetching Applications:', error);
            } finally {
                setLoading(false)
            }
        };

        const fetchApplicationCounter = async () => {
            try {
                const response = await axios.post('/api/recruitment/job-application-counter', { id: openingID }); // Adjust the API URL as needed
                const CounterValue = response.data[0];

                setTotalApplications(CounterValue.toal_application);

            } catch (error) {
                console.error('Error fetching Applicaion Counter:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplications();
        fetchApplicationCounter();
    }, [openingID]);

    if (loading) {
        return <Loader />
    }


    return (
        <ViewOpenings
            mode={params}
            rows={rows}
            TotalApplication={totalApplications}
        />
    );
};

export default ViewForm;
