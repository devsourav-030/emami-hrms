// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import RoleDetails from '@views/hr/EmpConfig'

const EmployeeTab = dynamic(() => import('@/views/hr/EmpConfig/empSettingsTab'))
const EmploymentStatusTab = dynamic(() => import('@/views/hr/EmpConfig/employment-status'))
// const PayFrequencyTab = dynamic(() => import('@/views/hr/EmpConfig/pay-frequency'))
// const RemunerationBasisTab = dynamic(() => import('@/views/hr/EmpConfig/remuneration-basis'))
// const JobTitlesTab = dynamic(() => import('@/views/hr/EmpConfig/job-titles'))
const PositionsTab = dynamic(() => import('@/views/hr/EmpConfig/positions'))
// const CompetencyLevelsTab = dynamic(() => import('@/views/hr/EmpConfig/competency-levels'))
// const EducationLevelsTab = dynamic(() => import('@/views/hr/EmpConfig/education-levels'))
// const LanguagesTab = dynamic(() => import('@/views/hr/EmpConfig/languages'))
// const LeaveTypesTab = dynamic(() => import('@/views/hr/EmpConfig/leave-types'))
// const AttendanceStatusTab = dynamic(() => import('@/views/hr/EmpConfig/attendance-status'))
// const BankAccountTypesTab = dynamic(() => import('@/views/hr/EmpConfig/bank-account-types'))
// const IdentityDocumentsTab = dynamic(() => import('@/views/hr/EmpConfig/identity-documents'))
// const EEOCategoriesTab = dynamic(() => import('@/views/hr/EmpConfig/eeoc-categories'))
// const WorkEligibilityDocTypesTab = dynamic(() => import('@/views/hr/EmpConfig/work-eligibility-document-types'))
// const VeteranStatusTab = dynamic(() => import('@/views/hr/EmpConfig/veteran-status'))
// const MilitaryServiceTypesTab = dynamic(() => import('@/views/hr/EmpConfig/military-service-types'))

// Vars
const tabContentList = () => ({
    empSettingsTab: <EmployeeTab />,
    employmentStatus: <EmploymentStatusTab />,
    // payFrequency: <PayFrequencyTab />,
    // remunerationBasis: <RemunerationBasisTab />,
    // jobTitles: <JobTitlesTab />,
    positions: <PositionsTab />,
    // competencyLevels: <CompetencyLevelsTab />,
    // educationLevels: <EducationLevelsTab />,
    // languages: <LanguagesTab />,
    // leaveTypes: <LeaveTypesTab />,
    // attendanceStatus: <AttendanceStatusTab />,
    // bankAccountTypes: <BankAccountTypesTab />,
    // identityDocuments: <IdentityDocumentsTab />,
    // eeocCategories: <EEOCategoriesTab />,
    // workEligibilityDocTypes: <WorkEligibilityDocTypesTab />,
    // veteranStatus: <VeteranStatusTab />,
    // militaryServiceTypes: <MilitaryServiceTypesTab />
})

const EmployeeConfig = () => {
    return <RoleDetails tabContentList={tabContentList()} />
}

export default EmployeeConfig
