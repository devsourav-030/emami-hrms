'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider';


const Profile = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('profile')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  return (
    <div className='flex flex-col justify-center items-start min-bs-[60dvh] relative p-6'>

      <TabContext value={activeTab}>
        <Grid container spacing={6}>
          <Grid item xs={3} className='flex flex-col '>
            <TabList sx={{ width: '100%', border: 0, paddingRight: '5px' }} onChange={handleChange} orientation="vertical">
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='View Profile' icon={<i className="ri-user-line" />} iconPosition='start' value='profile' className={`${activeTab === 'profile' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary p-4 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Change Password' icon={<i className="ri-lock-unlock-line" />} iconPosition='start' value='changepassword' className={`${activeTab === 'changepassword' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 p-4 hover:text-white hover:bg-primary`} />
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Document' icon={<i className="ri-draft-line" />} iconPosition='start' value='document' className={`${activeTab === 'document' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 p-4 hover:text-white hover:bg-primary`} />
            </TabList>

          </Grid>
          <Grid item xs={8}>

            <TabPanel value={activeTab} className='px-6'>
              {tabContentList[activeTab]}
            </TabPanel>
          </Grid>
        </Grid>
      </TabContext>

    </div>

  )
}

export default Profile
