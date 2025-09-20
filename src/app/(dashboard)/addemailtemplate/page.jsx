'use client'

/* MUI Imports */
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';

// Internal component imports
import Link from '@components/Link';

const addemailtemplate = () => {
  return (
    <Card className='m-5 p-5'>
      <CardContent>
        <Box className='flex justify-center'>
          <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
            <Grid item xs={12}>
              <Box className='flex justify-between'>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                  Email Templates
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Form Section */}
        <form className='flex justify-center'>
          <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
            <Grid item xs={6}>
              <Grid container spacing={0.5} alignItems="center">
                <Grid item xs={2} sx={{ padding: 0 }}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
                </Grid>
                <Grid xs={10}>
                  <TextField id="outlined-basic" sx={{ width: '95%' }} label="Name" variant="outlined" fullWidth />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={6}>
              <Grid container spacing={0.5} alignItems="center">
                <Grid item xs={2}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Type</FormLabel>
                </Grid>
                <Grid xs={10}>
                  <TextField id="outlined-basic" label="Type" variant="outlined" fullWidth />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              <Grid container spacing={0.5} alignItems="center">
                <Grid item xs={1}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Subject</FormLabel>
                </Grid>
                <Grid xs={11}>
                  <TextField id="type" label="Subject" variant="outlined" fullWidth />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              <Grid container spacing={0.5} alignItems="center">
                <Grid item xs={1}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Message</FormLabel>
                </Grid>
                <Grid xs={11}>
                  <TextField id="type" label="Type Your Message Here" variant="outlined" fullWidth multiline rows={4} />
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
              <Button variant='contained' type='submit'>
                Save Template
              </Button>
              <Button variant='outlined'>
                <Link href="/change-details">Cancel</Link>
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default addemailtemplate;

