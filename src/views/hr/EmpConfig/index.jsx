'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'



const EmployeeConfig = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('empSettingsTab')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  return (
    <div className='flex flex-col justify-center items-start min-bs-[60dvh] relative p-2'>

      <TabContext value={activeTab}>
        <Grid container spacing={2}>
          <Grid item xs={3} className='flex flex-col px-0transition ease-in-out delay-150 duration-150'>
            <TabList sx={{ width: '100%', border: 0, paddingRight: '5px', maxHeight: '90vh' }} onChange={handleChange} orientation="vertical" variant="scrollable">
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Employee Tabs' icon={<i className="ri-user-line" />} iconPosition='start' value='empSettingsTab' className={`${activeTab === 'empSettingsTab' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Employment Status' icon={<i className="ri-briefcase-line" />} iconPosition='start' value='employmentstatus' className={`${activeTab === 'employmentstatus' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Pay Frequency' icon={<i className="ri-calendar-line" />} iconPosition='start' value='payfrequency' className={`${activeTab === 'payfrequency' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Remuneration Basis' icon={<i className="ri-wallet-line" />} iconPosition='start' value='remunerationbasis' className={`${activeTab === 'remunerationbasis' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Job Titles' icon={<i className="ri-user-line" />} iconPosition='start' value='jobtitles' className={`${activeTab === 'jobtitles' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Positions' icon={<i className="ri-compass-line" />} iconPosition='start' value='positions' className={`${activeTab === 'positions' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Competency Levels' icon={<i className="ri-bar-chart-line" />} iconPosition='start' value='competencylevels' className={`${activeTab === 'competencylevels' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Education Levels' icon={<i className="ri-book-line" />} iconPosition='start' value='educationlevels' className={`${activeTab === 'educationlevels' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Languages' icon={<i className="ri-translate-line" />} iconPosition='start' value='languages' className={`${activeTab === 'languages' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Leave Types' icon={<i className="ri-calendar-schedule-line" />} iconPosition='start' value='leavetypes' className={`${activeTab === 'leavetypes' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Attendance Status' icon={<i className="ri-time-line" />} iconPosition='start' value='attendancestatus' className={`${activeTab === 'attendancestatus' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Bank Account Types' icon={<i className="ri-bank-card-line" />} iconPosition='start' value='bankaccounttypes' className={`${activeTab === 'bankaccounttypes' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Identity Documents' icon={<i className="ri-file-list-line" />} iconPosition='start' value='identitydocuments' className={`${activeTab === 'identitydocuments' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='EEOC Categories' icon={<i className="ri-government-line" />} iconPosition='start' value='eeoccategories' className={`${activeTab === 'eeoccategories' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Work Eligibility Document Types' icon={<i className="ri-file-copy-line" />} iconPosition='start' value='workeligibilitydocumenttypes' className={`${activeTab === 'workeligibilitydocumenttypes' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Veteran Status' icon={<i className="ri-shield-line" />} iconPosition='start' value='veteranstatus' className={`${activeTab === 'veteranstatus' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Military Service Types' icon={<i className="ri-service-line" />} iconPosition='start' value='militaryservicetypes' className={`${activeTab === 'militaryservicetypes' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />
            </TabList>
          </Grid>

          <Grid item xs={9} md={9} className='mt-8 ps-4'>
            <TabPanel value={activeTab} className='lg:px-6 md:pe-0 xm:px-2'>
              {tabContentList[activeTab]}
            </TabPanel>
          </Grid>
        </Grid>
      </TabContext>

    </div>
  )
}

export default EmployeeConfig
