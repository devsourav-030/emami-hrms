// Layout Imports
import { Box } from '@mui/material'

import LayoutWrapper from '@layouts/LayoutWrapper'
import VerticalLayout from '@layouts/VerticalLayout'

// Component Imports
import Providers from '@components/Providers'
import Navigation from '@components/layout/vertical/Navigation'
import Navbar from '@components/layout/vertical/Navbar'
import VerticalFooter from '@components/layout/vertical/Footer'
import HistoryBackButton from '@/components/history-back-button/historyBackButton'

const Layout = async ({ children }) => {
  // Vars
  const direction = 'ltr'

  return (
    <Providers direction={direction}>
      <LayoutWrapper
        verticalLayout={
          <VerticalLayout navigation={<Navigation />} navbar={<Navbar />} footer={<VerticalFooter />}>
            <Box className='flex flex-wrap justify-end m-2'>
              <HistoryBackButton />
            </Box>
            {children}
          </VerticalLayout>
        }
      />
    </Providers>
  )
}

export default Layout
