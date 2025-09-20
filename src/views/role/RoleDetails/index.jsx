'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'



const Profile = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('profile')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  return (
    <div className='flex flex-col justify-center items-start min-bs-[60dvh] relative p-2'>

      <TabContext value={activeTab}>
        <Grid container spacing={2}>
          <Grid item xs={3} className='flex flex-col px-0'>
            <TabList sx={{ width: '100%', border: 0, paddingRight: '5px', maxHeight: '90vh' }} onChange={handleChange} orientation="vertical" variant="scrollable">
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='View Profile' icon={<i className="ri-user-line" />} iconPosition='start' value='profile' className={`${activeTab === 'profile' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Document' icon={<i className="ri-file-text-line" />} iconPosition='start' value='document' className={`${activeTab === 'document' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Leave' icon={<i className="ri-calendar-schedule-line" />} iconPosition='start' value='leave' className={`${activeTab === 'leave' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Holiday' icon={<i className="ri-suitcase-line" />} iconPosition='start' value='holiday' className={`${activeTab === 'holiday' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />


              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Salary' icon={<i className="ri-wallet-3-line" />} iconPosition='start' value='salary' className={`${activeTab === 'salary' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />



              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Official' icon={<i className="ri-building-line" />} iconPosition='start' value='official' className={`${activeTab === 'official' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Personal' icon={<i className="ri-account-pin-circle-line" />} iconPosition='start' value='personal' className={`${activeTab === 'personal' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Contact' icon={<i className="ri-contacts-book-3-line" />} iconPosition='start' value='contact' className={`${activeTab === 'contact' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Skills' icon={<i className="ri-shield-star-line" />} iconPosition='start' value='skills' className={`${activeTab === 'skills' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              {/* <Divider variant="middle" component="tab" /> */}
              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Job History' icon={<i className="ri-chat-history-line" />} iconPosition='start' value='jobhistory' className={`${activeTab === 'jobhistory' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />



              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Experience' icon={<i className="ri-user-line" />} iconPosition='start' value='experience' className={`${activeTab === 'experience' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Education' icon={<i className="ri-book-2-line" />} iconPosition='start' value='education' className={`${activeTab === 'education' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Training & Certification' icon={<i className="ri-presentation-line" />} iconPosition='start' value='training' className={`${activeTab === 'training' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Medical Claims' icon={<i className="ri-hospital-line" />} iconPosition='start' value='medical' className={`${activeTab === 'medical' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Disability' icon={<i className="ri-lock-unlock-line" />} iconPosition='start' value='disability' className={`${activeTab === 'disability' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />



              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Dependency' icon={<i className="ri-team-line" />} iconPosition='start' value='dependency' className={`${activeTab === 'dependency' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Visa and Immigration' icon={<i className="ri-visa-fill" />} iconPosition='start' value='visaimigration' className={`${activeTab === 'visaimigration' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Corporate Card' icon={<i className="ri-id-card-line" />} iconPosition='start' value='corporatecard' className={`${activeTab === 'corporatecard' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Work Eligibility' icon={<i className="ri-user-line" />} iconPosition='start' value='workeligibility' className={`${activeTab === 'workeligibility' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Additional Details' icon={<i className="ri-lock-unlock-line" />} iconPosition='start' value='additionaldetails' className={`${activeTab === 'additiohnaldetails' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />


              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Pay slips' icon={<i className="ri-receipt-line" />} iconPosition='start' value='payslips' className={`${activeTab === 'payslips' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Remuneration' icon={<i className="ri-user-line" />} iconPosition='start' value='remuneration' className={`${activeTab === 'remuneration' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Security Credentials' icon={<i className="ri-lock-line" />} iconPosition='start' value='securitycredentials' className={`${activeTab === 'securitycredentials' ? 'bg-primary text-white' : 'bg-neutral-100'} flex justify-start border-2 hover:text-white hover:bg-primary px-4 py-3 rounded mb-1 mr-1`} />

              <Tab sx={{ width: '100%', paddingRight: '5px' }} label='Asset Details' icon={<i className="ri-lock-unlock-line" />} iconPosition='start' value='assetdetails' className={`${activeTab === 'assetdetails' ? 'bg-primary text-white' : 'bg-neutral-100'} flex border border-2 border-neutral-100 rounded mb-1 justify-start border-2 px-4 py-3 hover:text-white hover:bg-primary`} />



            </TabList>


          </Grid>
          <Grid item xs={8} md={9} className='mt-8'>

            <TabPanel value={activeTab} className='lg:px-6 md:pe-0'>
              {tabContentList[activeTab]}
            </TabPanel>
          </Grid>
        </Grid>
      </TabContext>

    </div>

  )
}

export default Profile
