'use client'
import { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios';

import Loader from '@components/loder'
import dayjs from 'dayjs'

// Next Imports

// Component Imports
import TravellingExpenseForm from '@/views/self-service/travel-expense/travelling-expense-form'

//const formattedDate = dayjs(holiday_date, 'DD-MM-YYYY').format('YYYY-MM-DD')

const TravellingExpenseFormFormPage = () => {
  const [loading, setLoading] = useState(true)
  const [journyModes, setjournyModes] = useState([]);
  const [advReq, setAdvReq] = useState([]);



  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'))

    const userId=token.username;

    const fetchJourneyMode = async () => {
      try {
        const response = await axios.get('/api/get-mode-of-journy');

        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.jour_type_id,
            parrent_id: item.parrent_id,
            label: item.journy_type_name
          }))
          : []

        setjournyModes(mappedData);

      } catch (error) {
        console.error('Error fetching Application:', error);
      } finally {
        setLoading(false)
      }
    };

    const fetchAdvanceReqNo = async () => {
      try {
        
        const response = await axios.post('/api/self-service/travelling-expenses/get-advance-requisition', { userId: userId });
        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.advid,
            label: item.request_id,
            advamount: item.total_bill_amount,
            advdate: dayjs(item.created_time).format('DD-MM-YYYY'),
          }))
          : []

          setAdvReq(mappedData);
          console.log('mappedData', advReq);

      } catch (error) {
        console.error('Error fetching Application:', error);
      } finally {
        setLoading(false)
      }
    }

    fetchAdvanceReqNo();

    fetchJourneyMode();

  }, []);

  if (loading) {
    return <Loader />
  }

  return <TravellingExpenseForm journyModes={journyModes} req={advReq} />
}

export default TravellingExpenseFormFormPage
