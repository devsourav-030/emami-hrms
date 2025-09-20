'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/openings/index'
import Loader from '@components/loder'


const Positions = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchOpenings = async () => {
      try {
        const tokenData = localStorage.getItem('tokenData')
        const parsedData = JSON.parse(tokenData);
        const username = parsedData.username;
        const response = await axios.post('/api/recruitment/openings/my-request', { username });



        const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
          id: item.id,
          requisitionCode: item.vacancyno,
          jobTitle: item.job_title,
          raisedBy: `${item.prefix} ${item.firstname} ${item.lastname}`,
          branch_name: item.bunit_name,
          department_name: item.department_name,
          section_name: item.section_name,
          no_of_vacancy: item.no_of_vacancy,
          candidate_count: item.my_candidate_count,
          applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
          requisitionStatus: item.status_name,
          status: item.status,
        })) : [];

        setRows(mappedData);


      } catch (error) {
        console.error('Error fetching openings:', error);
      } finally {
        setLoading(false)
      }
    };



    fetchOpenings();

  }, []);

  if (loading || rows.length < 0) {
    return <Loader /> // You can customize this loading indicator
  }


  return <Openings rows={rows} />
}

export default Positions
