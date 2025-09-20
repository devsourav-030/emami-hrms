'use client'
import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';
import LeaveDetails from './LeaveDetails';
import LeaveInformation from './LeaveInformation';

const Leave = () => {
  return (
    <div>
      <LeaveInformation />
    </div>
  );
};

export default Leave;
