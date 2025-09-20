'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

import FamilyForm from "@/views/profile/family/familyForm";
import Loader from '@components/loder';

const FamilyDetailsPage = ({ fid }) => {
    const [loading, setLoading] = useState(true);
    const [memberDetails, setMemberDetails] = useState(null);
    const [noData, setNoData] = useState(false);
    console.log(fid);
    useEffect(() => {
        const fetchFamilyMember = async () => {
            try {
                const response = await axios.post(`/api/hr/employee/family/edit-family`,{id:fid});
               
                if (response.data.length > 0) {
                    setMemberDetails(response.data[0]); // Assuming you want the first item
                } else {
                    setNoData(true);
                }
            } catch (error) {
                console.error('Error fetching family details:', error);
            } finally {
                setLoading(false);
            }
        };

         fetchFamilyMember(fid);
         
        
    }, [fid]); 
    if (loading) return <Loader />;
    if (noData) return <p>No family member found.</p>;

    return <FamilyForm fid={memberDetails} mode="edit" />;
};

export default FamilyDetailsPage;
