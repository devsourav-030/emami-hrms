// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import ProfileDetails from './ProfileDetails'
import ProfileDelete from './ProfileDelete'

const ViewProfile = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <ProfileDetails />
      </Grid>
    </Grid>
  )
}

export default ViewProfile
