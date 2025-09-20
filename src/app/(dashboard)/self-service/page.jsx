'use client'
import { useState } from 'react';

// MUI Imports
import Grid from '@mui/material/Grid'
import axios from 'axios'
import Loader from '@components/loder';

// Components Imports
import CardDashboard from '@components/card/CardDashboard'
import Link from 'next/link';

import { Typography, Divider, Button, Box } from '@mui/material';

const SelfService = () => {

  const [loading, setLoading] = useState(false);

  if (loading) {
    return <Loader />
  }
  const cardData = [
    { text: 'Mediclaim Reimbursement', src: '/images/pages/mediclaim.png', link: '/self-service/medical-reimbursement', color: 'text-primary' },
    { text: 'LTA Reimbursement', src: '/images/pages/lta.png', link: '/self-service/lta-reimbursement', color: 'text-primary' },
    { text: 'Sparsh', src: '/images/pages/sparsh.png', link: '/self-service/sparsh', color: 'text-primary' },
    { text: 'Travelling Expense', src: '/images/pages/travel-expense.png', link: '/self-service/travel-expense', color: 'text-primary' },
    { text: 'Vehicle Requisition', src: '/images/pages/vehicle.png', link: '/self-service/vehicle-requirement', color: 'text-primary' },
    { text: 'Advance Requisition', src: '/images/pages/advance-requisition.png', link: '/self-service/advance-requisition', color: 'text-primary' },
    { text: 'Application for Quarter', src: '/images/pages/quarter.png', link: '/self-service/quarter-request', color: 'text-primary' },
    { text: 'Quarter Repair', src: '/images/pages/quarter-repair.png', link: '/self-service/quarter-repaire-request', color: 'text-primary' },

    { text: 'Separation', src: '/images/pages/resignation-coming.png', link: '#', color: 'text-primary' },
    { text: 'Leave', src: '/images/pages/leave-management-coming.png', link: '#', color: 'text-primary' },
    { text: 'Payroll', src: '/images/pages/payroll-coming.png', link: '#', color: 'text-primary' }
  ]

  return (
    <Grid container spacing={6} className='flex justify-center'>
      <Grid item xs={12} md={12} lg={12} sm={12} className='grid'>
        {/* <Link href='/' className='justify-self-end inline-block'><Button variant='contained' size='small' color='primary' startIcon={<i className='ri-arrow-left-circle-fill text-white text-lg' />} >Back To Dashboard</Button></Link> */}
        <Typography variant='h3' color='primary' className='justify-self-center my-0 font-semibold inline-block'> Self Service </Typography>
        <Divider className='float-none mt-4'></Divider>
      </Grid>

      {cardData.map(({ text, src, link, color }) => (
        <Grid item xs={12} md={3} lg={3} sm={6} key={text}>
          <CardDashboard
            buttonText={text}
            src={src}
            altTag={text}
            imgHeight='80%'
            pageLink={link}
            buttonTextColor={color}
          />
        </Grid>
      ))}
    </Grid>
  )
}

export default SelfService;
