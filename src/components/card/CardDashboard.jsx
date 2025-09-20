import { Card, CardContent, Typography, Box, useMediaQuery, target } from '@mui/material'
import Link from 'next/link'

const TopManagementGrid = ({
  buttonText,
  src,
  altTag,
  children,
  pageLink,
  buttonTextColor = 'text-primary'
}) => {
  const isSmallScreen = useMediaQuery('(max-width:600px)') // Mobile
  const isMediumScreen = useMediaQuery('(max-width:1366px)') // Tablet
  const isLargeScreen = useMediaQuery('(max-width:1660px)') // Desktop

  return (

    <a target={target} href={pageLink} rel="noopener noreferrer">
      <Card
        sx={{
          width: isSmallScreen ? '100%' : isMediumScreen ? '100%' : '100%',
          minHeight: isSmallScreen ? 'auto' : isMediumScreen ? '250px' : isLargeScreen ? '250px' : '250px',
          '&:hover .hover-text': {
            color: '#000000' // Change to your desired hover color
          }
        }}
        className='bg-white backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl border border-slate-200 hover:border-primary transition-all duration-300 transform hover:scale-105 cursor-pointer p-2 flex justify-center items-center group hover:bg-slate-50'
      >
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <img
            src={src}
            alt={altTag}
            style={{
              maxWidth: '100%',
              //height: isSmallScreen ? '80%' : isMediumScreen ? '200px' : '80%',
              objectFit: 'contain'
            }}
            className='bottom-6 m-auto block'
          />
          <Box>
            <Typography
              variant='h6'
              className={`hover-text ${buttonTextColor} text-center mt-3 font-semibold group-hover:text-gray-800`}
            >
              {buttonText}
            </Typography>
          </Box>
          {children && <Box mt={2}>{children}</Box>}
        </CardContent>
      </Card>
    </a>

  )
}

export default TopManagementGrid
