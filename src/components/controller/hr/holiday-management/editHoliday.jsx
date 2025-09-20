'use client'
import React, { useState, useEffect } from 'react';
import AddHolidayManagement from '@views/hr/holidayManagement/add';
import axios from 'axios';
import Loader from '@components/loder';

const EditHolidayManagementPage = ({ hid }) => {
  const [loading, setLoading] = useState(true);
  const [holidayDetails, setHolidayDetails] = useState({});
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    if (!hid) return; // Prevent fetching if `hid` is undefined

    const fetchHoliday = async () => {
      try {

        const response = await axios.post('/api/hr/holiday/edit', { id: hid });
        console.log(response.data);
        if (response.data.success) {
          setHolidayDetails(response.data.holidayDetails);

        } else {
          console.warn('No holiday found for ID:', hid);
          setHolidayDetails(null);
        }
      } catch (error) {
        console.error('Error fetching Holiday:', error);
      } finally {
        setLoading(false);
      }
    };
    console.log(holidayDetails)
    fetchHoliday();
  }, [hid]);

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
  if (loading) return <Loader />;

  return (
    <>

      <AddHolidayManagement branches={branches} holidayData={holidayDetails} />

    </>
  );
};

export default EditHolidayManagementPage;
