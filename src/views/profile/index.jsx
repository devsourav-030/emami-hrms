'use client'

// React Imports
import { use, useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'



const Profile = ({ tabContentList }) => {



  const token = JSON.parse(localStorage.getItem('tokenData'))  // States

  const [hrAccess, setHrAccess] = useState(token.userHRMenuAccess);

  const [activeTab, setActiveTab] = useState('profile')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  const tabClass = (value) => `${activeTab === value ? 'bg-gradient-to-r from-primary to-purple-500 text-white' : 'bg-neutral-100'} flex border border-neutral-100 rounded mb-1 justify-start p-4 hover:text-white hover:bg-gradient-to-r from-primary to-purple-500`;

  return (
    <div className='flex flex-col justify-center items-start min-bs-[60dvh] relative p-6'>

      <TabContext value={activeTab} >
        <Grid container spacing={2}>
          <Grid item xs={3} className='flex flex-col py-1 px-1 bg-white rounded-lg'>
            <TabList sx={{ width: '100%', border: 0, paddingRight: '0' }} onChange={handleChange} orientation="vertical">
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='View Profile' icon={<i className="ri-user-line" />} iconPosition='start' value='profile' className={tabClass('profile')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }}  label={hrAccess == 1 ? 'Reset Password' : 'Change Password'} icon={<i className="ri-lock-unlock-line" />} iconPosition='start' value='changepassword' className={tabClass('changepassword')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Family Details' icon={<i className="ri-group-2-line" />} iconPosition='start' value='family' className={tabClass('family')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Document' icon={<i className="ri-draft-line" />} iconPosition='start' value='document' className={tabClass('document')} />
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Leave' icon={<i className="ri-calendar-check-line" />} iconPosition='start' value='leave' className={tabClass('leave')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Holiday' icon={<i className="ri-calendar-event-line" />} iconPosition='start' value='holiday' className={tabClass('holiday')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Salary' icon={<i className="ri-money-dollar-circle-line" />} iconPosition='start' value='salary' className={tabClass('salary')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Official' icon={<i className="ri-briefcase-line" />} iconPosition='start' value='official' className={tabClass('official')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Contact' icon={<i className="ri-contacts-line" />} iconPosition='start' value='contact' className={tabClass('contact')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Job Experience' icon={<i className="ri-history-line" />} iconPosition='start' value='jobhistory' className={tabClass('jobhistory')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Training' icon={<i className="ri-graduation-cap-line" />} iconPosition='start' value='training' className={tabClass('training')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Special Employee' icon={<i className="ri-wheelchair-line" />} iconPosition='start' value='disability' className={tabClass('disability')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Corporate Card' icon={<i className="ri-bank-card-line" />} iconPosition='start' value='corporatecard' className={tabClass('corporatecard')} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Payslips' icon={<i className="ri-file-text-line" />} iconPosition='start' value='payslips' className={tabClass('payslips')} />
              {hrAccess == 1 &&
                (<Tab sx={{ width: '100%', paddingRight: '5px' }} label='Advance Lock' icon={<i className="ri-rotate-lock-line" />} iconPosition='start' value='advancelock' className={tabClass('advancelock')} />)
              }
               {hrAccess == 1 &&
                (<Tab sx={{ width: '100%', paddingRight: '5px' }} label='PMS Settings' icon={<i className="ri-user-settings-line" />} iconPosition='start' value='pmssettings' className={tabClass('pmssettings')} />)
              }
            </TabList>
          </Grid>
          <Grid item xs={8}>
            <TabPanel value={activeTab} sx={{ height:'100%' }} className='px-6 py-8 bg-white rounded-lg shadow-[inset_0px_5px_15px_-3px_rgba(0,_0,_0,_0.2)] '>
              {tabContentList[activeTab]}
            </TabPanel>
          </Grid>
        </Grid>
      </TabContext>

    </div>

  )
}

export default Profile
