'use client'
import React, { useState, useEffect } from 'react';

import axios from 'axios'

import Loader from '@components/loder';

import DynamicAccordion from '@/views/hr/quarter/quarter-master';


export default function QuarterMasterPage() {
  const [Colonies, setColonies] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    const getColonies = async () => {
      try {
        setLoading(true);
        const response = await axios.post('/api/hr/quarter-master/get-active-colony')

        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            title: item.colony_name,
            content: item.quater_col_id,

          }))
          : []


        setColonies(mappedData)


      } catch (error) {
        console.error('Error fetching openings:', error)
      } finally {
        setLoading(false)
      }
    }

    getColonies()
  }, []);

  if (loading) {
    return <Loader />
  }

  return (
    <main style={{ padding: 24 }}>
      <DynamicAccordion Colonies={Colonies} heading='Quarter Master' />
    </main>
  );
}
