"use client"

import React, { useState, useEffect, useRef } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography, Divider, Grid, FormLabel, FormControl, MenuItem, InputLabel, Select, TextField } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';

import axios from 'axios';

import FileUploadButton from '@/components/file-upload-button/FileUploadButton';

const AppraisalLetterTable = ({ appraisalLetters, filePath }) => {

  const [animateTable, setAnimateTable] = useState(true); // Define animateTable state

  return (
    <TableContainer component={Paper} className={`transition-all duration-700 ease-in-out ${animateTable ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <Table>
        <TableHead>
          <TableRow className='bg-gradient-to-r from-primary to-purple-800'>
            <TableCell className='font-semibold text-base text-white'>Year</TableCell>
            <TableCell align="right" className='font-semibold text-base text-white'>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {appraisalLetters.length > 0 ? (
            appraisalLetters.map((appraisalLetter) => (
              <TableRow key={appraisalLetter.id}>
                <TableCell>
                  <Typography component='h3' className='capitalize font-medium'>{appraisalLetter.year}</Typography>
                </TableCell>
                <TableCell align="right">
                  <a href={`${filePath}${appraisalLetter.fileName}`} download={`${appraisalLetter.fileName}`}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<i className="ri-download-line " />}
                      style={{ marginRight: 10 }}
                      size='small'
                      className='font-semibold'
                    >
                      Download
                    </Button>
                  </a>

                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={3}>
                <Typography className='text-center p-3 font-medium'>No Document Available here</Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AppraisalLetterTable;
