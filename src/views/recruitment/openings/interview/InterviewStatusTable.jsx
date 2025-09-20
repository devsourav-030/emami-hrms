import React from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Box,
  Typography,
  Paper,
  Button
} from '@mui/material'
import dayjs from 'dayjs';

const headCells = [
  { id: 'id', label: 'Sr. No' },
  { id: 'interview_round', label: 'Interview Round' },
  { id: 'interviewer', label: 'Interviewer' },
  { id: 'start_time', label: 'Start Time' },
  { id: 'duration', label: 'Duration' },
  { id: 'status', label: 'Status' }

  // { id: 'action', label: 'Action' }
]

export default function InterviewStatusTable({ interviewList }) {


  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          px: 2,
          py: 1,
          bgcolor: '#f6f6f6',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography variant='h6' component='div' className='font-semibold py-2'>
          Interview Results
        </Typography>
      </Box>
      <TableContainer sx={{ marginTop: 0, marginBottom: 10 }} component={Paper}>
        <Table sx={{ minWidth: 750 }} aria-label='interview status table'>
          {/* Table Header */}
          <TableHead>
            <TableRow sx={{ backgroundColor: '#1568b6' }}>
              {headCells.map(headCell => (
                <TableCell
                  key={headCell.id}
                  style={{
                    color: 'white', // Common style
                    textAlign: headCell.id === 'action' ? 'right' : 'left'
                  }}
                  className='text-white'
                >
                  {headCell.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          {/* Table Body */}
          <TableBody>
            {interviewList.map(row => (
              <TableRow hover key={row.interview_id}>
                <TableCell>{row.interview_id}</TableCell>
                <TableCell>{row.round}</TableCell>
                <TableCell>{row.interviewer}</TableCell>
                <TableCell>{dayjs(row.interview_date_time).format('DD-MM-YYYY HH:mm')}</TableCell>
                <TableCell>{row.duration} Min</TableCell>
                <TableCell>{row.interview_status}</TableCell>
                {/*  <TableCell className='flex justify-end'>
                   <Button size='small' variant='contained'>
                    View
                  </Button>
                </TableCell> */}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
