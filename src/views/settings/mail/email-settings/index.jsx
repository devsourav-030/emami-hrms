// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import EmailDetails from './EmailDetails'

const Email = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <EmailDetails />
      </Grid>
    </Grid>
  )
}

export default Email
