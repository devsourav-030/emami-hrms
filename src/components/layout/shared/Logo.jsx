'use client'

// Third-party Imports
import styled from '@emotion/styled'

const Logo = ({ color }) => {
  return (
    <div className='flex items-center min-bs-[24px] justify-center'>
      <img src='/images/logos/logo.jpg' height={100} style={{ zIndex: 999999 }} />
    </div>
  )
}

export default Logo
