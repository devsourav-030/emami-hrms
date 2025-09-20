'use client'

import { useState, useEffect } from 'react';

import { Box, Divider, Paper, Typography } from '@mui/material';

import EmployeeTab from '@/components/controller/hr/employee/employeeDetails/empDetails'


const MyProfile = () => {
  const [userID, setUserID] = useState("");
  useEffect(() => {
    const tokenData = localStorage.getItem('tokenData');
    if (!tokenData) {
      console.error("No token found in localStorage");
      return;
    }

    const token = JSON.parse(tokenData);
    setUserID(token.userID);
  },);

  return (
    <Paper className='w-full p-4 bg-gradient-to-t from-slate-300 to-gray-50 shadow-[inset_0px_5px_15px_-3px_rgba(0,_0,_0,_0.2)]'>
      <Typography variant='h4' className='font-semibold Uppercase text-2xl text-primary ml-5 mt-3'>My Profile</Typography>
      <Divider className='mt-4 mb-2 border-1 border-primary'></Divider>
      <Box>
        {/* <Profile tabContentList={tabContentList(userID)} /> */}
        <EmployeeTab userID={userID} />
      </Box>
    </Paper>
  )
}

export default MyProfile
