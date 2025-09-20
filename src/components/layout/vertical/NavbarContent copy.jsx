'use client'


// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import IconButton from '@mui/material/IconButton'

// Third-party Imports
import classnames from 'classnames'

// Component Imports
import { Typography, Box } from '@mui/material'

import NavToggle from './NavToggle'
import NavSearch from '@components/layout/shared/search'
import UserDropdown from '@components/layout/shared/UserDropdown'

// Util Imports
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

const NavbarContent = () => {
  const [userFullName, setuserFullName] = useState('');

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'));

    setuserFullName(token.userprefix + ' ' + token.userfirstname);
  }, [])

  return (
    < Box sx={{ width: '100%' }} className='md:flex sm:flex xs:block justify-between items-center'>
      <Box
        sx={{
          width: {
            xs: '100%', // Full width on extra-small screens
            sm: '80%',  // 80% width on small screens
            md: '60%'   // 60% width on medium and larger screens
          }
        }}
        className={classnames(verticalLayoutClasses.navbarContent, 'flex items-center justify-between gap-4 is-full')}
      >
        <Box className='flex items-center gap-2 sm:gap-4' style={{ width: "100%" }}>
          <NavToggle />
          <NavSearch />
        </Box>
        <Box className='flex items-center gap-2 sm:gap-4' style={{ width: "100%" }}>
          <h1 className='flex justify-center items-center text-white'>HR-Saathi</h1>
          {/* <NavSearch /> */}

        </Box>

      </Box>
      <Box sx={{
        width: {
          xs: '100%', // Full width on extra-small screens
          sm: '20%',  // 80% width on small screens
          md: '40%'   // 60% width on medium and larger screens
        }
      }} className='flex flex-row'>
        {/* <Box sx={{ width: '100%' }} className='flex justify-end'>

        </Box> */}
        <Box sx={{ width: '100%' }} className='flex justify-end'>
          <IconButton className='text-white'>
            <i className='ri-notification-2-line' />
          </IconButton>
          <Typography color='text.primary' className='font-medium text-white text-right uppercase text-sm mt-3'>
            Welcome, {userFullName}
          </Typography>
          <UserDropdown />
        </Box>


      </Box>
    </Box>
  )
}

export default NavbarContent
