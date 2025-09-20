import { useState, useEffect } from 'react';

import axios from 'axios';

import AdvancaRequisitionForm from "@/views/self-service/advance-requisition/advance-requisition-form";
import Loader from '@components/loder'

const AdvancaRequisitionFormPage = () => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true)
    const [advanceTypes, setadvanceTypes] = useState([]);

    const [loanTaken, setLoanTaken] = useState(0);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.get('/api/get-advance-type');

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.adv_type_id,
                        label: item.type_name
                    }))
                    : [];

                setadvanceTypes(mappedData);
            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false);
            }
        };

        const fetchTotalLoanAmount = async (username) => {
            try {
                const response = await axios.post('/api/self-service/advance-requisition/get-active-advance', {
                    userId: username
                });

                const loanAmount = response.data[0]?.loan_amount; // Ensure response is an array
                setLoanTaken(loanAmount === null ? 'not taken' : loanAmount);
                //console.log('Loan Taken:', loanAmount === null ? 'not taken' : loanAmount);
            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false);
            }
        };

        const tokenData = localStorage.getItem('tokenData');

        if (tokenData) {
            try {
                const parsedToken = JSON.parse(tokenData);
                fetchTotalLoanAmount(parsedToken.username);
            } catch (error) {
                console.error('Error parsing tokenData:', error);
            }
        } else {
            console.warn('No tokenData found in localStorage.');
        }

        fetchApplicants();
    }, []);

    if (loading) {
        return <Loader />
    }

    return (
        <AdvancaRequisitionForm advanceTypes={advanceTypes} loan={loanTaken} />
    )
}

export default AdvancaRequisitionFormPage;
