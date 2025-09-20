'use client'
import { useState, useEffect } from 'react';
// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import TopManagement from '@views/top-management'

import axios from 'axios';


import Loader from '@components/loder'


const TopManagementPage = () => {

  const [topManagmentData, setTopManagmentData] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApplicants = async () => {
      try {

        const response = await axios.get('/api/top-management');

        const mappedData = response.data.filter(item => item.parent_id === 0)
          .map(parent => ({
            key: `p${parent.id}`,
            name: `${parent.prefix} ${parent.firstname} ${parent.lastname}`,
            department: parent.job_title,
            image: `../upload/profile-image/${parent.profile_picture}`,
            about: "",
            child: response.data.filter(child => child.parent_id === parent.id)
              .map(child => ({
                key: `c${child.id}`,
                name: `${child.prefix} ${child.firstname} ${child.lastname}`,
                department: child.department,
                image: (child.profile_picture.length > 0) ? `../upload/profile-image/${child.profile_picture}` : `../upload/profile-image/profile.png`,
                about: "This is just test",
              }))
          }));

        console.log(mappedData);


        setTopManagmentData(mappedData);

      } catch (error) {
        console.error('Error fetching Data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  if (loading) {
    return <Loader />
  }

  return <TopManagement managemnt={topManagmentData} />
}

export default TopManagementPage
