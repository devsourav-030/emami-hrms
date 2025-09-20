import { useState, useEffect } from 'react';

import axios from 'axios';

import MedicalReimbursementForm from "@/views/self-service/medical-reimbursement/medical-reimbursement-form";

const MedicalReimbursementFormPage = () => {
    const [relationOptions, setRelationOptions] = useState([]);
    const [userID, setUserID] = useState("");

    useEffect(() => {
        const tokenData = localStorage.getItem('tokenData');

        if (tokenData) {
            const token = JSON.parse(tokenData);

            setUserID(token.userID);  // Set userID once
        } else {
            console.error("No token found in localStorage");
        }
    }, []);
    useEffect(() => {
        const fetchRelation = async () => {
            if (!userID) return; // Avoid fetching if userID is not set

            try {
                const response = await axios.post(`/api/self-service/medical-reimbursement/get-family-elegible-list`, {
                    employeeID: userID
                });

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.fid,
                        label: item.relation_name
                    }))
                    : []

                setRelationOptions(mappedData);
            } catch (error) {
                console.error('Error fetching relation list:', error);
            }
        };

        fetchRelation();
    }, [userID]);


    return <MedicalReimbursementForm relationOptions={relationOptions} />
};

export default MedicalReimbursementFormPage;
