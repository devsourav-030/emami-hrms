// React Imports
import { useRef, useState, useEffect } from 'react'
// MUI Imports
import Chip from '@mui/material/Chip'
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

import { Link } from 'next/link';

const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='ri-arrow-right-s-line' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ scrollMenu }) => {
  // Hooks
  const theme = useTheme()
  const [UserRole, setUserRole] = useState('');
  const [UserHrAccess, setUserHrAccess] = useState(0);
  const { isBreakpointReached, transitionDuration } = useVerticalNav()
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar


  //console.log(mode);
  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'));
    setUserRole(token.userRoleId);
    setUserHrAccess(token.userHRMenuAccess);


  }, [])

  //console.log("hhhhhhhhhhhhhhhh->" + UserHrAccess);

  const IsHrAvccess = UserHrAccess;

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
          className: 'bs-full overflow-y-auto overflow-x-hidden',
          onScroll: container => scrollMenu(container, false)
        }
        : {
          options: { wheelPropagation: false, suppressScrollX: true },
          onScrollY: container => scrollMenu(container, true)
        })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}

      <Menu
        menuItemStyles={menuItemStyles(theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-line' /> }}
        menuSectionStyles={menuSectionStyles(theme)}
      >
        <MenuItem href='/' icon={<i className='ri-home-smile-line' />}>
          Home
        </MenuItem>
        <MenuItem href='/knowledge-centre' icon={<i className='ri-book-shelf-line' />}>
          Knowledge Centre
        </MenuItem>
        <MenuItem href='/top-management' icon={<i className='ri-group-line' />}>
          Top Management
        </MenuItem>
        <MenuItem href='/organisation-chart' icon={<i className='ri-organization-chart' />}>
          Organisation Chart
        </MenuItem>
        <MenuItem href='/appraisal' icon={<i className='ri-article-line text-lg' />}>
          Appraisal
        </MenuItem>
        <SubMenu
          label='Settings'
          icon={<i className='ri-settings-3-line' />}
        >

          <SubMenu label='Mail' icon={<i className='ri-mail-settings-line text-xl' />}>
            <MenuItem href={`/settings/mail/email-settings`}>Email Settings</MenuItem>
            <MenuItem href={`/settings/mail/email-template`}>Email Template</MenuItem>
          </SubMenu>
          <SubMenu
            label='Apprisal'
            icon={<i className='text-lg ri-funds-line' />}
          >
            <MenuItem href={`/settings/appraisal`}>
              Apprisals
            </MenuItem>
            <MenuItem href={`/settings/appraisal/rattings`}>
              Apprisal Rattings
            </MenuItem>

          </SubMenu>
          <SubMenu label='Module' icon={<i className='ri-sound-module-fill text-xl' />}>
            <MenuItem href={`/settings/module`}>Module Lists</MenuItem>
          </SubMenu>
          <SubMenu label='General' icon={<i className='ri-list-settings-line text-xl' />}>
            <MenuItem href={`/settings/general/oil-pricing`}>Oil Pricing</MenuItem>
            <MenuItem href={`/settings/general/gender`}>
              Gender Lists
            </MenuItem>
            <MenuItem href={`/settings/general/time-zones`}>
              Time Zones
            </MenuItem>
            <MenuItem href={`/settings/general/marital-status`}>
              Marital Status
            </MenuItem>
            <MenuItem href={`/settings/general/prefixes`}>
              Prefixes
            </MenuItem>
          </SubMenu>

          <SubMenu label='Currency' icon={<i className='ri-settings-3-line text-xl' />}>
            <MenuItem href={`/settings/currencies`}>
              Currency
            </MenuItem>
          </SubMenu>

          <SubMenu label='Organization' icon={<i className='ri-settings-3-line text-xl' />}>
            <MenuItem href={`/role-list`}>
              Organization Info
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Business Units
            </MenuItem>
            <MenuItem href={`/settings/organization/departments`}>
              Departments
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Organization Structure
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Organization Hierarchy
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Announcements
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Organization
            </MenuItem>
            <MenuItem href={`/role-details`}>
              Organization
            </MenuItem>
          </SubMenu>

        </SubMenu>
        {/* <SubMenu label='Recruitments' icon={<i className='ri-sticky-note-add-line text-xl' />}>
          <MenuItem component={Link} href={`/recruitment/openings/internal`}>
            Internal Jobs
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/openings`}>
            Openings / Positions
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/add-openings`}>
            Add Opening
          </MenuItem>
        </SubMenu> */}
        {IsHrAvccess > 0 && (
          <SubMenu label='HR' icon={<i className='ri-account-pin-circle-line' />}>
            {/* <MenuItem href={`/hr/top-management`}>Top Management</MenuItem>
            <MenuItem href={`/hr/organization-chart`}>Organization Structure</MenuItem> */}
            <MenuItem href={`/hr/employee/employee-list`}>
              Employee
            </MenuItem>
            <SubMenu label='Knowledge Centre' icon={<i className='ri-book-shelf-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/knowledge-centre`}>
                Articals
              </MenuItem>
              <MenuItem component={Link} href={`/hr/knowledge-centre/categories`}>
                Categories
              </MenuItem>
            </SubMenu>
            <SubMenu
              label='Recruitmens'
              icon={<i className='ri-folder-user-line text-xl' />}
            >
              <MenuItem component={Link} href={`/hr/job-openings`}>
                Job Openings
              </MenuItem>
              <MenuItem component={Link} href={`/hr/interviews`}>
                Interviews
              </MenuItem>
              <MenuItem component={Link} href={`/hr/shortlistedcandidates`}>
                Shortlisted Candidates
              </MenuItem>

            </SubMenu>
            <SubMenu label='Self Service' icon={<i className='ri-briefcase-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/medical-reimbursement`}>
                Mediclaim  Reimbursement
              </MenuItem>
              <MenuItem component={Link} href={`/hr/lta-reimbursement`}>
                LTA Reimbursement
              </MenuItem>
              <MenuItem component={Link} href={`/hr/sparsh`}>
                Sparsh
              </MenuItem>
              <MenuItem component={Link} href={`/hr/advance-requisition`}>
                Advance Requisition
              </MenuItem>
              <MenuItem component={Link} href={`/hr/vehicle-requirement`}>
                Vehicle Requisition
              </MenuItem>
              <MenuItem component={Link} href={`/hr/travel-expense`}>
                Travelling Expense
              </MenuItem>
              <MenuItem component={Link} href={`/hr/resignations`}>
                Resignations
              </MenuItem>
            </SubMenu>

            <SubMenu label='Quarter' icon={<i className='ri-building-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/quarter-request`}>
                Quarter Alloatment Request
              </MenuItem>
              <MenuItem component={Link} href={`/hr/quarter-repaire-request`}>
                Quarter Repaire Request
              </MenuItem>
              <MenuItem component={Link} href={`/hr/change-quarter-request`}>
                Quarter Change Request
              </MenuItem>
            </SubMenu>

            {/* <MenuItem component={Link} href={`/hr/vehicle-requirement`}>
              Vehicle Requisition
            </MenuItem>
            */}
            <MenuItem href={`/hr/holiday-management`} icon={<i className='ri-calendar-check-line text-xl' />}>Holiday Mangement</MenuItem>
            <SubMenu label='Reports' icon={<i className='ri-file-chart-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/reports/job-opening-report`}>
                Job opening report
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/mediclaim-reimbursement`}>
                Medical Reimbursement
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/lta-reimbursement`}>
                Lta Reimbursement
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/sparsh`}>
                Sparsh
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/vehicle-requirement`}>
                Vehicle Requisition
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/advance-requisition`}>
                Advance Requisition
              </MenuItem>
              <MenuItem component={Link} href={`/hr/reports/travel-expense`}>
                Travel Expense
              </MenuItem>
            </SubMenu>
            {/* <MenuItem component={Link} href={`/hr/job-opening-report`}>
              job opening report
            </MenuItem> */}
            {/* <MenuItem component={Link} href={`/hr/search-medical-reimbursement`}>
              Search Mediclaim  Reimbursement
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-lta-reimbursement`}>
              Search LTA Reimbursement
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-sparsh`}>
              Search Sparsh
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-advance-requisition`}>
              Search Advance Requisition
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-quarter-request`}>
              Search Quarter Alloatment Request
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-quarter-repaire-request`}>
              Search Quarter Repaire Request
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-change-quarter-request`}>
              Search Quarter Change Request
            </MenuItem>
            <MenuItem component={Link} href={`/hr/search-vehicle-requirement`}>
              Search Vehicle Requisition
            </MenuItem> */}

            {/* <SubMenu label='Self Services' icon={<i className='ri-settings-3-line' />}>
              <MenuItem component={Link} href={`/self-service/medical-reimbursement/hr`}>
                MR Requisitions
              </MenuItem>
              <MenuItem component={Link} href={`/self-service/lta-reimbursement/hr`}>
                LTA Reimbursement
              </MenuItem>
              <MenuItem component={Link} href={`/self-service/sparsh/hr`}>
                Sparsh
              </MenuItem>
              <MenuItem component={Link} href={`/self-service/advance-requisition/hr`}>
                Advance Requisition
              </MenuItem>
              <MenuItem href={`/self-service/vehicle-requirement/hr`}>HR Vehicle Requisition</MenuItem>
            </SubMenu> */}





            <SubMenu
              label='Leave Management'
              icon={<i className='ri-settings-3-line text-xl' />}
            >
              <MenuItem href={`/role-list`}>
                Leave Management Options
              </MenuItem>
              <MenuItem href={`/role-details`}>
                Employee Leave Summary
              </MenuItem>
              <MenuItem href={`/role-details`}>
                Add Employee Leave
              </MenuItem>
            </SubMenu>




            <SubMenu
              label='Exit Procedure'
              icon={<i className='ri-settings-3-line text-xl' />}
            >
              <MenuItem href={`/role-list`}>
                Exit Types
              </MenuItem>

            </SubMenu>



            <SubMenu
              label='Employee Configuration'
              icon={<i className='ri-settings-3-line text-xl' />}
            >
              <MenuItem href={`/role-list`}>
                Employee Tabs
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Employment Status
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Pay Frequency
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Remuneration Basis
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Job Titles
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Positions
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Competency Levels
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Education Levels
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Languages
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Leave Types
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Attendance Status
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Bank Account Types
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Identity Documents
              </MenuItem>
              <MenuItem href={`/role-list`}>
                EEOC Categories
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Work Eligibility Document Types
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Veteran Status
              </MenuItem>
              <MenuItem href={`/role-list`}>
                Military Service Types
              </MenuItem>
            </SubMenu>

          </SubMenu>
        )}



        <SubMenu
          label='Recruitmens'
          icon={<i className='ri-folder-user-line' />}
        >
          <MenuItem component={Link} href={`/recruitment/openings`}>
            Openings / Positions
          </MenuItem>
          <SubMenu
            label='Approvals'
            icon={<i className='ri-fingerprint-line' />}
          >
            <MenuItem component={Link} href={`/recruitment/openings/approval/pending`}>
              Pending Openings
            </MenuItem>
            <MenuItem component={Link} href={`/recruitment/openings/approval/approved`}>
              Approved Openings
            </MenuItem>
          </SubMenu>
          <SubMenu
            label='Interviews'
            icon={<i className='ri-briefcase-line' />}
          >
            <MenuItem component={Link} href={`/recruitment/my-interviews`}>
              Interviews
            </MenuItem>
            <MenuItem component={Link} href={`/recruitment/pending-interviews`}>
              Pending Interviews
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label='Self Service' icon={<i className='ri-briefcase-line' />}>
          <MenuItem component={Link} href={`/self-service/medical-reimbursement`}>
            Mediclaim Reimbursement
          </MenuItem>
          <MenuItem component={Link} href={`/self-service/lta-reimbursement`}>
            LTA Reimbursement
          </MenuItem>
          <MenuItem component={Link} href={`/self-service/sparsh`}>
            Sparsh
          </MenuItem>
          <MenuItem href={`/self-service/vehicle-requirement`}>Vehicle Requisition</MenuItem>
          <MenuItem href={`/self-service/travel-expense`}>Travelling Expense</MenuItem>
          <MenuItem component={Link} href={`/self-service/advance-requisition`}>
            Advance Requisition
          </MenuItem>
          {/* <MenuItem component={Link} href={`/self-service/quarter-list`}>
            Quarter List
          </MenuItem> */}
          {/*<MenuItem component={Link} href={`/self-service/quarter-list/add`}>
           Application for Quarter
          </MenuItem>*/}
          <SubMenu label='Quarter' icon={<i className='ri-community-line text-xl' />}>
            <MenuItem component={Link} href={`/self-service/quarter-request`}>
              Quarter Request
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/change-quarter-request`}>
              Alter Quarter
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/quarter-repaire-request`}>
              Quarter Repaire
            </MenuItem>
          </SubMenu>

          <MenuItem component={Link} href={`/self-service/resignation`}>
            Resignations
          </MenuItem>
        </SubMenu>
        <SubMenu label='Approvals' icon={<i className='ri-fingerprint-line' />}>
          <SubMenu label='Pending Approvals' icon={<i className='ri-question-line text-xl' />}>
            <MenuItem component={Link} href={`/self-service/medical-reimbursement/approval/pending`}>
              Mediclaim Reimbursement
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/lta-reimbursement/approval/pending`}>
              LTA Reimbursement
            </MenuItem>
            <MenuItem MenuItem component={Link} href={`/self-service/sparsh/approval/pending`}>
              Sparsh
            </MenuItem>
            <MenuItem href={`/self-service/vehicle-requirement/approval/pending`}>Vehicle Requisition</MenuItem>
            <MenuItem href={`/self-service/travel-expense/approval/pending`}>Travelling Expense</MenuItem>
            <MenuItem component={Link} href={`/self-service/advance-requisition/approval/pending`}>
              Advance Requisition
            </MenuItem>
            {/* <MenuItem component={Link} href={`/self-service/quarter-request/approval/pending`}>
              Quarter List
            </MenuItem> */}
            <SubMenu label='Quarter' icon={<i className='ri-community-line text-xl' />}>
            </SubMenu>
            <MenuItem component={Link} href={`/self-service/quarter-request/approval/pending`}>
              Quarter Request
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/change-quarter-request/approval/pending`}>
              Alter Quarter
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/quarter-repaire-request/approval/pending`}>
              Quarter Repaire
            </MenuItem>

            <MenuItem component={Link} href={`/self-service/resignation/approval/pending`}>
              Resignations
            </MenuItem>

          </SubMenu>
          <SubMenu label='Approved Services' icon={<i className='ri-shield-check-line text-xl' />}>
            <MenuItem component={Link} href={`/self-service/medical-reimbursement/approval/approved`}>
              Mediclaim Reimbursement
            </MenuItem>
            <MenuItem component={Link} href={`/self-service/lta-reimbursement/approval/approved`}>
              LTA Reimbursement
            </MenuItem>
            <MenuItem MenuItem component={Link} href={`/self-service/sparsh/approval/approved`}>
              Sparsh
            </MenuItem>
            <MenuItem href={`/self-service/vehicle-requirement/approval/approved`}>Vehicle Requisition</MenuItem>
            <MenuItem href={`/self-service/travel-expense/approval/approved`}>Travelling Expense</MenuItem>
            <MenuItem component={Link} href={`/self-service/advance-requisition/approval/approved`}>
              Advance Requisition
            </MenuItem>
            {/* <MenuItem component={Link} href={`/self-service/quarter-list/approval/approved`}>
              Quarter List
            </MenuItem> */}
            <SubMenu label='Quarter' icon={<i className='ri-community-line text-xl' />}>
              <MenuItem component={Link} href={`/self-service/quarter-request/approval/approved`}>
                Quarter Request
              </MenuItem>
              <MenuItem component={Link} href={`/self-service/change-quarter-request/approval/approved`}>
                Alter Quarter
              </MenuItem>
              <MenuItem component={Link} href={`/self-service/quarter-repaire-request/approval/approved`}>
                Quarter Repaire
              </MenuItem>
            </SubMenu>

            <MenuItem component={Link} href={`/self-service/resignation/approval/approved`}>
              Resignations
            </MenuItem>

          </SubMenu>

        </SubMenu>





      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu
