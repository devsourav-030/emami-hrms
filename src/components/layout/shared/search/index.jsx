'use client'

// MUI Imports
import IconButton from '@mui/material/IconButton'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

const NavSearch = () => {
  // Hooks
  const { isBreakpointReached } = useVerticalNav()

  return isBreakpointReached ? (
    <div className='flex items-center cursor-pointer gap-2 bg-white rounded-3xl' style={{ width: "100%" }}>

      <IconButton className='text-textPrimary'>
        <i className='ri-search-line' />
      </IconButton>
      <div className='whitespace-nowrap select-none text-textDisabled'>Search</div>
    </div>
  ) : (

    <div className='flex items-center cursor-pointer gap-2 bg-white rounded-3xl' style={{ width: "100%" }}>

      <IconButton className='text-textPrimary'>
        <i className='ri-search-line' />
      </IconButton>
      <div className='whitespace-nowrap select-none text-textDisabled'>Search</div>
    </div>
  )
}

export default NavSearch
