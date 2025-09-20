import React, { useEffect, useState } from 'react';
import axios from 'axios';
import WallOfFameForm from '@/views/hr/wall-of-fame/monthlywall';
import AnnualAward from '@/views/wall-of-fame/annual'
import Loader from '@/components/loder';

const freqMap = {
    1: 'Monthly',
    2: 'Quarterly',
    3: 'Yearly',
};

const WallDataComponent = ({ eventfreq, hrAccess }) => {

    const [eventTitle, setEventTitle] = useState('');
    const [eventDetails, setEventDetails] = useState([]);
    const [empDetails, setEmpDetails] = useState([]);
    const [awardFreqHd, setAwardFreqHd] = useState('');
    const [selectedempDetails, setSelectedempDetails] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async (eventfreq) => {
            try {
                const response = await axios.post('/api/hr/wall-of-fame/get-details', { wallid: eventfreq });
                setEventTitle(response.data.eventTitle[0].event_title);
                setEventDetails(response.data.eventDetails);
                setEmpDetails(response.data.empDetails);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching wall of fame details:', error);
                setLoading(false);
            }
        };

        fetchDetails(eventfreq);
        setAwardFreqHd(freqMap[eventfreq] || '');



    }, [eventfreq]);

    useEffect(() => {
        const fetchEmpDetails = async (eventDetails) => {
            const selectedEmployee = eventDetails.map((employee) => employee.employee_id);
            console.log('Selected Employee:', selectedEmployee);
            try {
                const response = await axios.post('/api/hr/employee/get-employee', { userID: selectedEmployee });

                setSelectedempDetails(response.data.empDetails);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching wall of fame details:', error);
                setLoading(false);
            }
        };

        fetchEmpDetails(eventDetails);
        console.log('Selected Employee Details:', selectedempDetails);
    }, [eventDetails]);
    if (loading) {
        return <Loader />;
    }
    return (
        hrAccess == 1 ? (
            <WallOfFameForm
                eventfreq={eventfreq}
                eventTitle={eventTitle}
                eventDetails={eventDetails}
                empDetails={empDetails}
                awardFreqHd={awardFreqHd}
            />
        ) : (
            <AnnualAward
                title={eventTitle}
                data={eventDetails}
                eventfreq={eventfreq}
            />)
    );

};

export default WallDataComponent;
