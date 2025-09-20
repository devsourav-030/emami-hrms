// MUI Imports


'use client'

// React Imports
import { useRef, useState, useEffect } from 'react'

import { Link } from 'next/link';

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


const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='ri-arrow-right-s-line' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ scrollMenu }) => {
  // Hooks
  const theme = useTheme()
  const [UserRole, setUserRole] = useState('')
  const [IsHrAvccess, setUserHrAccess] = useState(0)
  const { isBreakpointReached, transitionDuration } = useVerticalNav()
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'))

    setUserRole(token.userRoleId)
    setUserHrAccess(token.userHRMenuAccess)
  }, [])

  //console.log('hhhhhhhhhhhhhhhh->' + UserHrAccess)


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
        renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-line text-xl' /> }}
        menuSectionStyles={menuSectionStyles(theme)}
      >
        <MenuItem href='/' icon={<i className='ri-home-smile-line text-xl' />}>
          Home
        </MenuItem>
        <MenuItem href='/my-profile' icon={<i className='ri-account-pin-circle-line text-xl' />}>
          My Profile
        </MenuItem>

        <MenuItem href='/organisation-chart' icon={<i className='ri-organization-chart' />}>
          Organisation Chart
        </MenuItem>
        <MenuItem href='/self-service' icon={<i className='ri-settings-3-line text-xl' />}>
          Self Services
        </MenuItem>
        <MenuItem href='/notice-board' icon={<i className='ri-file-copy-2-line text-xl' />}>
          Notice/ Announcement
        </MenuItem>
        <MenuItem href='/appraisal' icon={<i className='ri-article-line text-lg' />}>
          PMS
        </MenuItem>
        <SubMenu label='PMS Approvals' icon={<i className='ri-article-line text-xl' />}>
          <MenuItem component={Link} href={`/appraisal/approval/pending`}>
            Pending Appraisals
          </MenuItem>
          <MenuItem component={Link} href={`/appraisal/approval/approved`}>
            Approved Appraisals
          </MenuItem>
          <MenuItem component={Link} href={`/appraisal/hr-apprisal-search`}>
            HR Appraisals
          </MenuItem>
          <SubMenu label='Bell Curve' icon={<i className='ri-line-chart-line text-xl' />}>
            <MenuItem component={Link} href={`/appraisal/appraiser-bell-curve`}>
              Appraiser Bell Curve
            </MenuItem>
            <MenuItem component={Link} href={`/appraisal/reviewer-bell-curve`}>
              Reviewer Bell Curve
            </MenuItem>
            {IsHrAvccess > 0 && (
              <MenuItem component={Link} href={`/appraisal/hr-bell-curve`}>
                Hr Bell Curve
              </MenuItem>
            )}

          </SubMenu>
          <SubMenu label='PMS Report' icon={<i className='ri-line-chart-line text-xl' />}>
            <MenuItem component={Link} href={`/appraisal/appraiser-pms-report`}>
              Appraiser Report
            </MenuItem>
            <MenuItem component={Link} href={`/appraisal/reviewer-pms-report`}>
              Reviewer Report
            </MenuItem>
            <MenuItem component={Link} href={`/appraisal/hr-pms-report`}>
              Hr Report
            </MenuItem>

          </SubMenu>
        </SubMenu>
        <MenuItem href='/knowledge-centre' icon={<i className='ri-book-shelf-line text-xl' />}>
          Knowledge Centre
        </MenuItem>

        <MenuItem href='/training' icon={<i className='ri-presentation-line text-xl' />}>
          Training
        </MenuItem>
        {/* <SubMenu label='Recruitments' icon={<i className='ri-sticky-note-add-line text-xl' />}>
          <MenuItem component={Link} href={`/recruitment/openings`}>
            Openings / Positions
          </MenuItem>

          <MenuItem component={Link} href={`/recruitment/add-openings`}>
            Add Opening
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/approved-requisitions`}>
            Approved Requisitions
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/rejected-requisitions`}>
            Rejected Requisitions
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/candidates`}>
            Candidates
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/interviews`}>
            Interviews
          </MenuItem>
          <MenuItem component={Link} href={`/recruitment/shortlistedcandidates`}>
            Shortlisted Candidates
          </MenuItem>
        </SubMenu> */}
        <MenuItem href='/event-gallery' icon={<i className='ri-gallery-view-2 text-xl' />}>
          Event Gallery
        </MenuItem>
        <MenuItem href='/wall-of-fame' icon={<i className='ri-award-line text-xl' />}>
          Wall of Fame
        </MenuItem>
        <MenuItem href='/survey-feedback' icon={<i className='ri-survey-line text-xl' />}>
          Survey & Feedback
        </MenuItem>
        <MenuItem href='/policy' icon={<i className='ri-shield-star-line text-xl' />}>
          Policies
        </MenuItem>
        <SubMenu label='Approvals' icon={<i className='ri-fingerprint-line text-xl' />}>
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
            <MenuItem component={Link} href={`/self-service/quarter-request/approval/pending`}>
              Quarter List
            </MenuItem>

            <MenuItem component={Link} href={`/self-service/resignation-approval/pending`}>
              Resignations
            </MenuItem>
            <MenuItem component={Link} href={`/appraisal/approval/pending`}>
              Appraisals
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
            <MenuItem component={Link} href={`/self-service/quarter-list/approval/approved`}>
              Quarter List
            </MenuItem>

            <MenuItem component={Link} href={`/self-service/resignation-approval/approved`}>
              Resignations
            </MenuItem>
            <MenuItem component={Link} href={`/appraisal/approval/approved`}>
              Appraisals
            </MenuItem>

          </SubMenu>
        </SubMenu>
        {IsHrAvccess > 0 && (
          <SubMenu label='HR' icon={<i className='ri-account-pin-circle-line' />}>
            {/* <MenuItem href={`/hr/top-management`}>Top Management</MenuItem>
            <MenuItem href={`/hr/organization-chart`}>Organization Structure</MenuItem> */}
            <MenuItem href={`/hr/employee/employee-list`}>
              Employee
            </MenuItem>
            <MenuItem href='/hr/event-gallery' icon={<i className='ri-gallery-view-2 text-xl' />}>
              Event Gallery
            </MenuItem>
            <MenuItem href='/hr/wall-of-fame' icon={<i className='ri-award-line text-xl' />}>
              Wall of Fame
            </MenuItem>
            <SubMenu label='Knowledge Centre' icon={<i className='ri-book-shelf-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/knowledge-centre`}>
                Articals
              </MenuItem>
              <MenuItem component={Link} href={`/hr/knowledge-centre/categories`}>
                Categories
              </MenuItem>
            </SubMenu>

            <SubMenu label='Notice Board' icon={<i className='ri-artboard-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/notice-board`}>
                Notices
              </MenuItem>
              <MenuItem component={Link} href={`/hr/notice-board/categories`}>
                Categories
              </MenuItem>
            </SubMenu>
            <SubMenu label='Quarter' icon={<i className='ri-building-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/quarter-master`}>
                Quarter Master
              </MenuItem>
            </SubMenu>
            <SubMenu label='Policy' icon={<i className='ri-shield-star-line text-xl' />}>
              <MenuItem component={Link} href={`/hr/policy`}>
                Policy
              </MenuItem>
              <MenuItem component={Link} href={`/hr/policy/categories`}>
                Categories
              </MenuItem>
            </SubMenu>

            {/* <SubMenu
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

          </SubMenu> */}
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
            </SubMenu>




            {/* <MenuItem href={`/hr/holiday-management`} icon={<i className='ri-calendar-check-line text-xl' />}>Holiday Mangement</MenuItem> */}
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






            {/* <SubMenu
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
          </SubMenu> */}



            {/* <SubMenu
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
          </SubMenu> */}

          </SubMenu>
        )}
        {IsHrAvccess > 0 && (
          <SubMenu label='Admin' icon={<i className='ri-account-pin-circle-line text-xl' />}>
            {/* <MenuItem href='#' icon={<i className='ri-book-shelf-line text-xl' />}>
            Dashboard
          </MenuItem> */}

            <SubMenu label='Settings' icon={<i className='ri-settings-3-line text-xl' />}>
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
                <MenuItem href={`#`}>Gender Lists</MenuItem>
                <MenuItem href={`#`}>Time Zones</MenuItem>
                <MenuItem href={`#`}>Marital Status</MenuItem>
                <MenuItem href={`#`}>Prefixes</MenuItem>
              </SubMenu>

              {/* <SubMenu label='Location' icon={<i className='ri-map-pin-line text-xl' />}>
            <MenuItem href={`#`}>Countries</MenuItem>
            <MenuItem href={`#`}>States</MenuItem>
            <MenuItem href={`#`}>Cities</MenuItem>
          </SubMenu> */}

              <SubMenu label='Currency' icon={<i className='ri-settings-3-line text-xl' />}>
                <MenuItem href={`/role-list`}>Currencies</MenuItem>
              </SubMenu>

              <SubMenu label='Organization' icon={<i className='ri-settings-3-line text-xl' />}>
                <MenuItem href={`/role-list`}>Organization Info</MenuItem>
                <MenuItem href={`/role-details`}>Business Units</MenuItem>
                <MenuItem href={`/settings/organization/departments`}>Departments</MenuItem>
                <MenuItem href={`/role-details`}>Organization Structure</MenuItem>
                <MenuItem href={`/role-details`}>Organization Hierarchy</MenuItem>

                <MenuItem href={`/role-details`}>Announcements</MenuItem>
                <MenuItem href={`/role-details`}>Organization</MenuItem>
                <MenuItem href={`/role-details`}>Organization</MenuItem>
              </SubMenu>
            </SubMenu>
            {/* <SubMenu label='Reports' icon={<i className='ri-file-chart-line text-xl' />}>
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
          </SubMenu> */}




          </SubMenu>
        )}








      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu
