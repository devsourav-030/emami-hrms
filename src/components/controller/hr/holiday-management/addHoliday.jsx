'use client'
import React, { useState, useEffect } from 'react';

import AddHolidayManagement from '@views/hr/holidayManagement/add'
import axios from 'axios';

const addHolidayMangementPage = () => {

    const [branches, setBranches] = useState([]);

    const fetchBranch = async () => {
        try {
          const response = await axios.get('/api/branch-list')
          const branch = response.data
          console.log(branch)
          const formattedBranch = branch.map(e => ({
            label: ` ${e.bunit_name}`,
            id: e.bid
          }))
          setBranches(formattedBranch)
        } catch (error) {
          console.error('Error fetching Department list:', error)
        }
      }
    
      useEffect(() => {
        fetchBranch();
      }, [])

    return( <AddHolidayManagement branches={branches} /> )
}

export default addHolidayMangementPage
