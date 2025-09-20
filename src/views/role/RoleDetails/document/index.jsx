"use client"

import React, { useState } from 'react';

import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TextField, Box, Typography } from '@mui/material';

import FileUploadButton from '@/components/file-upload-button/FileUploadButton';

const Document = () => {
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Document 1' },
    { id: 2, name: 'Document 2' },
  ]);

  const [newDocumentName, setNewDocumentName] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const handleToggleUpload = () => {
    setShowUpload(!showUpload);
  };

  const handleAddDocument = () => {
    if (newDocumentName) {
      setDocuments([...documents, { id: Date.now(), name: newDocumentName }]);
      setNewDocumentName('');
      handleToggleUpload();
    }
  };



  const handleDeleteDocument = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  return (
    <div>
      <Box className='flex justify-between pt-6'>
        <Typography component='h4' className='font-bold pb-3 text-xl'>Documents</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<i className="ri-file-add-line" />}
          onClick={handleToggleUpload}
          style={{ marginBottom: 20 }}

        >
          {showUpload ? 'Cancel' : 'Add Document'}
        </Button>

      </Box>
      {showUpload && (
        <Box sx={{ paddingX: '30px' }} className='flex flex-col items-center mb-5'>
          <FileUploadButton />
        </Box>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow className='bg-primary'>
              <TableCell className='font-semibold text-base text-white'>Name</TableCell>
              <TableCell align="right" className='font-semibold text-base text-white'>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {documents.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell><Typography component='h3'>{doc.name}</Typography></TableCell>
                <TableCell align="right">
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleDeleteDocument(doc.id)}
                    startIcon={<i className="ri-delete-bin-line" />}
                    style={{ marginLeft: 10 }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

    </div>
  );
};

export default Document;
