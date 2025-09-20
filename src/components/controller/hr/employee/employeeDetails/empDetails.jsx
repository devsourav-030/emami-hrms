'use client'

import { useState, useEffect } from 'react';
// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import Profile from '@views/profile'
//import FamilyTab from '@/components/controller/profile/family/familyTab'



const ProfileTab = dynamic(() => import('@/views/profile/profile'))
const PasswordTab = dynamic(() => import('@/views/profile/changepassword'))
const FamilyTab = dynamic(() => import('@/components/controller/profile/family/familyTab'))
//const FamilyTab = dynamic(() => import('@/components/controller/profile/family/familyTab'))

const DocumentTab = dynamic(() => import('@/views/profile/document'))
const LeaveTab = dynamic(() => import('@/views/profile/leave'))
const HolidayTab = dynamic(() => import('@/views/profile/holiday'))
const SalaryTab = dynamic(() => import('@/views/profile/salary'))

const OfficialTab = dynamic(() => import('@/views/profile/official'))
const PersonalTab = dynamic(() => import('@/views/profile/personal'))
const ContacTTab = dynamic(() => import('@/views/profile/contact'))
const SkillsTab = dynamic(() => import('@/views/profile/skills'))
const JobTab = dynamic(() => import('@/views/profile/jobhistory'))
const EducationTab = dynamic(() => import('@/views/profile/education'))
const ExperienceTab = dynamic(() => import('@/views/profile/experience'))
const MediclaimTab = dynamic(() => import('@/views/profile/mediclaim'))
const DisabilityTab = dynamic(() => import('@/views/profile/disability'))
const VisaTab = dynamic(() => import('@/views/profile/visa'))
const CorporateTab = dynamic(() => import('@/views/profile/corporatecard'))
const TrainingTab = dynamic(() => import('@/views/profile/training'))

const EligibilityTab = dynamic(() => import('@/views/profile/workeligibility'))
const AddedetailsTab = dynamic(() => import('@/views/profile/additionaldetails'))
const PayslipsTab = dynamic(() => import('@/views/profile/payslips'))
const RemunerationTab = dynamic(() => import('@/views/profile/remuneration'))
const SecurityTab = dynamic(() => import('@/views/profile/securitycredentials'))
const AdvanceLockTab = dynamic(() => import('@/views/profile/advance-lock'))
const PmsSettingsTab = dynamic(() => import('@/views/profile/pms-access'))



// Vars


const EmpDetails = ({ userID }) => {

  const tabContentList = (userID) => ({
    profile: <ProfileTab userid={userID} />,
    changepassword: <PasswordTab userid={userID} />,
    family: <FamilyTab userid={userID} />,
    document: <DocumentTab userid={userID} />,
    leave: <LeaveTab userid={userID} />,
    holiday: <HolidayTab userid={userID} />,
    salary: <SalaryTab userid={userID} />,
    official: <OfficialTab userid={userID} />,
    personal: <PersonalTab userid={userID} />,
    contact: <ContacTTab userid={userID} />,
    skills: <SkillsTab userid={userID} />,
    jobhistory: <JobTab userid={userID} />,
    experience: <ExperienceTab userid={userID} />,
    training: <TrainingTab userid={userID} />,
    education: <EducationTab userid={userID} />,
    medical: <MediclaimTab userid={userID} />,
    disability: <DisabilityTab userid={userID} />,
    visaimigration: <VisaTab userid={userID} />,
    corporatecard: <CorporateTab userid={userID} />,
    workeligibility: <EligibilityTab userid={userID} />,
    additiohnaldetails: <AddedetailsTab userid={userID} />,
    payslips: <PayslipsTab userid={userID} />,
    remuneration: <RemunerationTab userid={userID} />,
    securitycredentials: <SecurityTab userid={userID} />,
    advancelock: <AdvanceLockTab userid={userID} />,
    pmssettings: <PmsSettingsTab userid={userID} />
  })


  return <Profile tabContentList={tabContentList(userID)} />
}

export default EmpDetails
