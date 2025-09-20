'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'

const EmailSettings = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('email')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  return (
    <TabContext value={activeTab}>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <TabList onChange={handleChange} variant='scrollable'>
            <Tab label='Server Settings' icon={<i className='ri-user-3-line' />} iconPosition='start' value='email' />
            <Tab
              label='Email Template'
              icon={<i className="ri-mail-check-line" />}
              iconPosition='start'
              value='emailtemplate'
            />

          </TabList>
        </Grid>
        <Grid item xs={12}>
          <TabPanel value={activeTab} className='p-0'>
            {tabContentList[activeTab]}
          </TabPanel>
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default EmailSettings
