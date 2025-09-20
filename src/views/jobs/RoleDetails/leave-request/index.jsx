// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import LeaveRequest from '@views/role/RoleDetails/leave/LeaveRequest'


const LeaveRequestPage = () => {
  return (
    <Grid container spacing={0}>
      <Grid item xs={12} md={6}>
        <LeaveRequest />
      </Grid>

    </Grid>
  )
}

export default LeaveRequestPage
