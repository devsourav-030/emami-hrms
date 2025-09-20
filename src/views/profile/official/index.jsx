
import { Autocomplete, TextField, Button, Box, Typography, Stack } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';


// Vars


const Official = () => {
  return (

    // <div className='flex flex-col min-bs-[60dvh] relative px-6'>
    //   <p>This is Official page</p>
    // </div>
    <Box
      component="form"
      className="rounded-lg p-6"
      sx={{ maxWidth: 650, mx: 'auto', mt: 4, backgroundColor: '#fff', boxShadow: 3 }}
    >
      <Typography variant="h5" gutterBottom className="text-primary font-bold mb-4">
        Employee Official Selection
      </Typography>

      <Typography variant="h6">Select Employee Group</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Employee Group"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />
      </Box>

      <Typography variant="h6">Select Payroll Area</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Payroll Area"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">SBU</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="SBU"
          fullWidth
          disabled
        />

      </Box>

      <Typography variant="h6">Select Business Unit</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Business Unit"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Select Function</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Function"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Select Department</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Department"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Select Section</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Section"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Designation</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="Designation"
          fullWidth
        />

      </Box>

      <Typography variant="h6">Select Role Type</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Role Type"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Joining Date</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="04-06-1984"
          fullWidth
        />
      </Box>

      <Typography variant="h6">UAN</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="UAN"
          fullWidth
        />
      </Box>

      <Typography variant="h6">ESI</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="ESI"
          fullWidth
        />
      </Box>

      <Typography variant="h6">Notice Period</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="Notice Period"
          fullWidth
        />
      </Box>

      <Typography variant="h6">Select Grade</Typography>
      <Box className='mt-3'>
        <Autocomplete
          renderInput={(params) => (
            <TextField
              {...params}
              label="Grade"
              fullWidth
              InputProps={{ ...params.InputProps }}
            />
          )}
          disabled
          sx={{ mb: 3 }}
        />

      </Box>

      <Typography variant="h6">Last Promotion</Typography>
      <Box className='mt-3 mb-3'>
        <TextField
          label="Last Promotion"
          fullWidth
        />
      </Box>

      <Typography variant="h6">Shoe Size</Typography>
      <Box className='mt-3 mb-5'>
        <TextField
          label="Shoe Size"
          fullWidth
        />
      </Box>
      <Stack direction="row" spacing={2} >
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Edit
        </Button>
      </Stack>
    </Box>

  )
}

export default Official
