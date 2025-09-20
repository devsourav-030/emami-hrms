'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import LtaReimbursementForm from "@/views/self-service/lta-reimbursement/lta-reimbursement-form";

import Loader from '@components/loder';

const LtaReimbursementFormPage = () => {
    const [Families, setFamilies] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");



        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/employee/family/get-family', {
                    user_id: user
                })

                const mappedData = [
                    { id: 0, label: `${token.userprefix} ${token.userfirstname} ${token.userlastname} (SELF)` }, // Add this object before mapping
                    ...(
                        Array.isArray(response.data)
                            ? response.data.map(item => ({
                                id: item.fid,
                                label: `${item.family_name} (${item.relation_name})`
                            }))
                            : []
                    )
                ];


                setFamilies(mappedData) // Ensure rows is set to an array
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchUserList()
    }, [])

    if (loading) {
        return <Loader />
    }


    return (
        <LtaReimbursementForm Families={Families} />
    )
}

export default LtaReimbursementFormPage;
