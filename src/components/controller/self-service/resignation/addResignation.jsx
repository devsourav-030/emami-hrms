'use client'
import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import axios from 'axios';

import ResignForm from "@/views/self-service/resignation/ResignForm";
import Loader from '@components/loder';
import { encode } from '@configs/encryption';

const ResignFormPage = () => {
  const router = useRouter();
  const [applicantDeteils, setApplicantDetails] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tokenData = localStorage.getItem('tokenData');
        const parsedData = JSON.parse(tokenData);
        let userID = parsedData.username;

        setLoading(true);

        // Check for existing resignation application
        const response2 = await axios.post('/api/self-service/resignation/my-active-resign', { userID });

        if (response2.data.length > 0) {
          const currentStatus = response2.data[0].status;

          // const currentRowID = response2.data[0].reg_id;


          if (currentStatus == 1) {
            setLoading(true);
            alert("Your Resignation is waiting for apporval");
            window.location.reload();

            return;
          } else if (currentStatus == 2) {
            setLoading(true);
            alert("Your Resignation is already approved");
            window.location.reload();

            return;
          } else if (currentStatus == 5) {
            setLoading(true);
            alert("Your Resignation is under review");
            window.location.reload();

            return;
          }
        }

        const response = await axios.post('/api/hr/employee/get-employee', { userID });

        if (response.data.length > 0) {
          setApplicantDetails(response.data[0]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return <ResignForm applicantDeteils={applicantDeteils} />;
};

export default ResignFormPage;
