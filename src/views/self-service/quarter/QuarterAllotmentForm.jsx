import React, { useState } from 'react'
import {
  Box,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Button,
  CardContent,
  Card,
  CardHeader,
  Typography, Grid, FormLabel
} from '@mui/material'

// Sample data for options
const blocks = ['Block A', 'Block B', 'Block C', 'Block D']
const floors = ['Ground Floor', 'First Floor', 'Second Floor']
const qrNumbers = ['Qr. No-1', 'Qr. No-2', 'Qr. No-3']
const allotments = ['Allotment 1', 'Allotment 2', 'Allotment 3', 'Allotment 4']

const QuarterAllotmentForm = () => {
  const [formData, setFormData] = useState({
    block: '',
    floor: '',
    qrNumber: '',
    allotment: ''
  })

  const handleChange = event => {
    const { name, value } = event.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = event => {
    event.preventDefault()
    console.log('Form Data:', formData)
    alert(`Selected Options: ${JSON.stringify(formData, null, 2)}`)
  }

  return (
    <Card className='p-8 max-is-[600px] rounded m-auto block'>
      <CardContent>
        <Typography component='h2' color='primary' className='mb-5 text-xl font-semibold'>
          Add Quarter Allotment
        </Typography>
        <form onSubmit={e => e.preventDefault()}>
          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12} className='mb-3'>
              <FormLabel sx={{ fontWeight: 600, color: 'black',  }}>Block Name</FormLabel>
              <FormControl fullWidth className='mt-2'>
                <InputLabel id='block-label'>Block</InputLabel>
                <Select
                  labelId='block-label'
                  id='block'
                  name='block'
                  value={formData.block}
                  onChange={handleChange}
                  label='Block'
                >
                  {blocks.map((block, index) => (
                    <MenuItem key={index} value={block}>
                      {block}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item md={12} sm={12} xs={12} className='mb-3'>
              {/* Floor Selection */}
              <FormLabel sx={{ fontWeight: 600, color: 'black',  }}>Floor Name</FormLabel>
              <FormControl fullWidth className='mt-2'>
                <InputLabel id='floor-label'>Floor</InputLabel>
                <Select
                  labelId='floor-label'
                  id='floor'
                  name='floor'
                  value={formData.floor}
                  onChange={handleChange}
                  label='Floor'
                >
                  {floors.map((floor, index) => (
                    <MenuItem key={index} value={floor}>
                      {floor}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item md={12} sm={12} xs={12} className='mb-3'>
              {/* Qr. Number Selection */}
              <FormLabel sx={{ fontWeight: 600, color: 'black',  }}>Quarter Name</FormLabel>
              <FormControl fullWidth className='mt-2'>
                <InputLabel id='qr-label'>Qr. Number</InputLabel>
                <Select
                  labelId='qr-label'
                  id='qrNumber'
                  name='qrNumber'
                  value={formData.qrNumber}
                  onChange={handleChange}
                  label='Qr. Number'
                >
                  {qrNumbers.map((qr, index) => (
                    <MenuItem key={index} value={qr}>
                      {qr}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item md={12} sm={12} xs={12} className='mb-5'>
              {/* Allotment Selection */}
              <FormLabel sx={{ fontWeight: 600, color: 'black',  }}>Allotment</FormLabel>
              <FormControl fullWidth className='mt-2'>
                <InputLabel id='allotment-label'>Allotment</InputLabel>
                <Select
                  labelId='allotment-label'
                  id='allotment'
                  name='allotment'
                  value={formData.allotment}
                  onChange={handleChange}
                  label='Allotment'
                >
                  {allotments.map((allotment, index) => (
                    <MenuItem key={index} value={allotment}>
                      {allotment}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </form>
        <Box className='flex justify-end mt-4'>
          {/* Submit Button */}
          <Button variant='contained' color='primary' type='submit'>
            Submit
          </Button>
          <Button variant='contained' type='submit' className='ml-2 bg-slate-600'>
            Back
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default QuarterAllotmentForm
