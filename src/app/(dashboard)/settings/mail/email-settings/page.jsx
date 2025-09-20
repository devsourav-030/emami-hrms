// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
// import EmailDetails from '@views/email-settings/email/EmailDetails'

import EmailDetails from '@views/settings/mail/email-settings/EmailDetails'

const EmailSettingsPage = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} className='flex items-center justify-center'>
        <EmailDetails />
      </Grid>
    </Grid>
  )
}

export default EmailSettingsPage
