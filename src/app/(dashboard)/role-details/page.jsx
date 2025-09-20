// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import RoleDetails from '@views/role/RoleDetails'

const ProfileTab = dynamic(() => import('@/views/role/RoleDetails/profile'))
const DocumentTab = dynamic(() => import('@/views/role/RoleDetails/document'))
const LeaveTab = dynamic(() => import('@/views/role/RoleDetails/leave'))
const HolidayTab = dynamic(() => import('@/views/role/RoleDetails/holiday'))
const SalaryTab = dynamic(() => import('@/views/role/RoleDetails/salary'))

const OfficialTab = dynamic(() => import('@/views/role/RoleDetails/official'))
const PersonalTab = dynamic(() => import('@/views/role/RoleDetails/personal'))
const ContacTTab = dynamic(() => import('@/views/role/RoleDetails/contact'))
const SkillsTab = dynamic(() => import('@/views/role/RoleDetails/skills'))
const JobTab = dynamic(() => import('@/views/role/RoleDetails/jobhistory'))
const EducationTab = dynamic(() => import('@/views/role/RoleDetails/education'))
const ExperienceTab = dynamic(() => import('@/views/role/RoleDetails/experience'))
const MedicalTab = dynamic(() => import('@/views/role/RoleDetails/medical'))
const DisabilityTab = dynamic(() => import('@/views/role/RoleDetails/disability'))
const VisaTab = dynamic(() => import('@/views/role/RoleDetails/visa'))
const CorporateTab = dynamic(() => import('@/views/role/RoleDetails/corporatecard'))
const TrainingTab = dynamic(() => import('@/views/role/RoleDetails/training'))

const EligibilityTab = dynamic(() => import('@/views/role/RoleDetails/workeligibility'))
const AddedetailsTab = dynamic(() => import('@/views/role/RoleDetails/additionaldetails'))
const PayslipsTab = dynamic(() => import('@/views/role/RoleDetails/payslips'))
const RemunerationTab = dynamic(() => import('@/views/role/RoleDetails/remuneration'))
const SecurityTab = dynamic(() => import('@/views/role/RoleDetails/securitycredentials'))
const AssetdetailsTab = dynamic(() => import('@/views/role/RoleDetails/assetdetails'))
const LeaveRequestTab = dynamic(() => import('@/views/role/RoleDetails/leave-request'))



// Vars
const tabContentList = () => ({
  profile: <ProfileTab />,
  document: <DocumentTab />,
  leave: <LeaveTab />,
  leavereq: <LeaveRequestTab />,
  holiday: <HolidayTab />,
  salary: <SalaryTab />,
  official: <OfficialTab />,
  personal: <PersonalTab />,
  contact: <ContacTTab />,
  skills: <SkillsTab />,
  jobhistory: <JobTab />,
  experience: <ExperienceTab />,
  training: <TrainingTab />,
  education: <EducationTab />,
  medical: <MedicalTab />,
  disability: <DisabilityTab />,
  visaimigration: <VisaTab />,
  corporatecard: <CorporateTab />,
  workeligibility: <EligibilityTab />,
  additiohnaldetails: <AddedetailsTab />,
  payslips: <PayslipsTab />,
  remuneration: <RemunerationTab />,
  securitycredentials: <SecurityTab />,
  assetdetails: <AssetdetailsTab />
})

const MyRole = () => {
  return <RoleDetails tabContentList={tabContentList()} />
}

export default MyRole
