'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'
import dayjs from 'dayjs';

import Loader from '@components/loder';

import HrAppraisalsListing from '@views/hr/appraisal/hrAppraisalListing';

const HrAppraisalsPage = ({ business_unit, department, financial_year }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true)



  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'))
    const user = token.username

    const fetchUserList = async () => {
      try {
        setLoading(true);

        const response = await axios.post('/api/appraisal/hr-apprisal-list', { business_unit: business_unit, department: department, financial_year: financial_year })

        console.log(response.data)

        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.apid,
            name: `${item.prefix} ${item.firstname} ${item.lastname}`,
            designantion: item.job_title,
            department: item.department,
            applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
            financial_year: item.financial_year,
            approval_id: item.approval_id,
          }))
          : []

        setRows(mappedData)






      } catch (error) {
        setLoading(false);
        console.error('Error fetching :', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserList()


  }, [business_unit, department, financial_year])



  if (loading) {
    return <Loader />
  }

  console.log('rows', rows)

  return <HrAppraisalsListing
    rows={rows} pageTitle="HR Appraisal List"

  />
}

export default HrAppraisalsPage
