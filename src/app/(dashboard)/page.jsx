'use client'

import { useState, useEffect } from 'react'

import { useMediaQuery, Grid, Box } from '@mui/material'
import axios from 'axios'

import Loader from '@components/loder'
import CardDashboard from '@components/card/CardDashboard'
import HomeSlider from '@views/dashboard/HomeSlider'

const DashboardAnalytics = () => {
  const [serviceStatusCount, setserviceStatusCount] = useState([])
  const [loading, setLoading] = useState(false)




  const cardData = [
    { text: 'My Profile', src: '/images/pages/profile.png', link: '/my-profile', color: 'text-primary' },
    { text: 'Organisation Chart', src: '/images/pages/organisation.png', link: '/organisation-chart', color: 'text-primary' },
    { text: 'Self Service', src: '/images/pages/self-service.png', link: '/self-service', color: 'text-primary' },
    { text: 'Notice / Announcement', src: '/images/pages/notice-board.png', link: '/notice-board', color: 'text-primary' },
    { text: 'PMS', src: '/images/pages/pms.png', link: '/appraisal', color: 'text-primary' },
    { text: 'Knowledge Center', src: '/images/pages/Knowledge-center.png', link: '/knowledge-centre', color: 'text-primary' },
    { text: 'Training & Development', src: '/images/pages/training2-coming.png', link: '#', color: 'text-primary' },
    { text: 'Event Gallery', src: '/images/pages/event-gallary-2.png', link: '/event-gallery', color: 'text-primary' },
    { text: 'Recruitment', src: '/images/pages/recruitment-coming.png', link: '#', color: 'text-primary' },
    { text: 'Wall of Fame', src: '/images/pages/wfm.png', link: '/wall-of-fame', color: 'text-primary' },
    { text: 'Survey & Feedback', src: '/images/pages/survey-coming.png', link: '#', color: 'text-primary' },
    { text: 'Policies', src: '/images/pages/policies.png', link: '/policy', color: 'text-primary' },

  ]


  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sm={12} md={12} lg={12} >
        <HomeSlider />
      </Grid>
      {cardData.map(({ text, src, link, color }, index) => (
        <Grid item xs={4} sm={4} md={2} lg={2} key={index}>
          <CardDashboard
            buttonText={text}
            src={src}
            altTag={text}

            //imgHeight='80%' // Responsive image height
            pageLink={link}
            buttonTextColor={color}
          />
        </Grid>
      ))}
    </Grid>
  )
}

export default DashboardAnalytics
