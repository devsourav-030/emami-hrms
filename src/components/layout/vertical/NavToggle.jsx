'use client'

// Hook Imports
import { useState } from 'react'

import IconButton from '@mui/material/IconButton'

import useVerticalNav from '@menu/hooks/useVerticalNav'

const NavToggle = () => {

  // Hooks
  const { toggleVerticalNav, isBreakpointReached } = useVerticalNav()
  const [isNavOpen, setIsNavOpen] = useState(true)

  const handleClick = () => {
    toggleVerticalNav()
    setIsNavOpen(prevState => !prevState)
  }

  return (
    <>
      {/* <i className='ri-menu-line text-xl cursor-pointer' onClick={handleClick} /> */}
      {/* Comment following code and uncomment above code in order to toggle menu on desktop screens as well */}
      {/* {isBreakpointReached && <i className='ri-menu-line text-xl cursor-pointer' onClick={handleClick} />} */}
      <IconButton className='text-white'><i className={`ri-${isNavOpen ? 'arrow-left-circle-line' : 'menu-line'} text-2xl cursor-pointer`} onClick={handleClick} /></IconButton>
    </>
  )
}

export default NavToggle
