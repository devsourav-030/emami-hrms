import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Button, Typography, FormControlLabel, FormLabel, IconButton, Radio, RadioGroup, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Paper, Grid, } from '@mui/material';

import { Autocomplete } from '@mui/material';


const AwardForm = ({ eventTitle, awardFreq, empDetails, eventDetails, eventfreq, awardFreqHeading }) => {

  const employeeOptions = empDetails.map((emp) => ({
    id: emp.emp_sap_id,
    label: `${emp.prefix} ${emp.firstname} ${emp.lastname} (${emp.emp_sap_id})`,
  }));
  const [errormessageform, setErrorMessageForm] = useState('');
  const [formSuccess, setformSuccess] = useState("")
  const [awardTitle, setAwardTitle] = useState(eventTitle || '');
  const [rows, setRows] = useState({
    eventTitle: eventTitle || '',
    awardFreq: awardFreq || '',
    awardInfo: [
      {
        id: 1,
        awardName: '',
        rewardType: 'E',
        selectedEmployee: null,
        awardDetail: '',
        imgSrc: null,
        image: null,
      },
    ],
  });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResponse, setSubmitResponse] = useState(null);
  const eventFilePath = `/uploads/wall-of-fame/${awardFreq}`
  //const eventFilePath = `api/hr/wall-of-fame/upload-file`
  useEffect(() => {
    setAwardTitle(eventTitle || '');

    if (eventDetails && eventDetails.length > 0) {
      const awards = eventDetails.map((award, index) => {
        let imgSrc = award.uploded_img;

        return {
          id: index + 1,
          awardName: award.first_heading || '',
          rewardType: award.award_type || 'E',
          // selectedEmployee: award.employee_id,
          selectedEmployee: employeeOptions.find(opt => opt.id === award.employee_id) || null,
          awardDetail: award.last_heading || '',
          imgSrc,
          image: null,
          UplodedIMG: award.uploded_img || '',

        };
      });
      setRows({
        eventTitle: eventTitle || '',
        awardFreq: awardFreq || '',
        awardInfo: awards,
      });
    }
  }, [eventTitle, awardFreq, eventDetails, empDetails]);

  const handleRowChange = (id, field, value) => {
    setRows((prev) => {
      const updated = prev.awardInfo.map((row) => {
        if (row.id === id) {
          if (field === 'selectedEmployee' && value && value.id) {
            // Always store the full employee object
            return { ...row, selectedEmployee: value };
          }
          return { ...row, [field]: value };
        }
        return row;
      });
      return { ...prev, awardInfo: updated };
    });
  };

  const handleImageUpload = async (id, event) => {
    const files = event.target.files;

    if (files && files.length !== 0) {
      const selectedFile = files[0];
      const fileSizeInMB = selectedFile.size / (1024 * 1024);

      if (fileSizeInMB > 1) {
        alert('File size exceeds 1 MB');
        return;
      }

      if (!selectedFile.type.startsWith('image/')) {
        alert('Only image files are allowed');
        return;
      }

      const formData = new FormData();
      formData.append('wallimage', selectedFile);
      formData.append('awardFreq', awardFreq);

      try {
        setLoading(true);
        const response = await axios.post('/api/hr/wall-of-fame/upload-file', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.status === 200) {
          let newImgName = response.data.fileName;
          setRows((prevRows) => {
            const updatedAwardInfo = prevRows.awardInfo.map((row) =>
              row.id === id ? { ...row, image: selectedFile, imgSrc: newImgName } : row
            );
            return { ...prevRows, awardInfo: updatedAwardInfo };
          });
        }
        else {
          alert(response.data.error);
        }
      } catch (error) {
        console.error(error);
        alert('Unable to upload file');
      } finally {
        setLoading(false);
      }
    }
  };


  const handleRemoveImage = (id) => {
    setRows((prev) => {
      const updated = prev.awardInfo.map((row) =>
        row.id === id ? { ...row, image: null, imgSrc: null } : row
      );
      return { ...prev, awardInfo: updated };
    });
  };

  const deleteRow = (id) => {
    setRows((prev) => ({
      ...prev,
      awardInfo: prev.awardInfo.filter((row) => row.id !== id),
    }));
  };

  const addNewRow = () => {
    const newRow = {
      id: rows.awardInfo.length + 1,
      awardName: '',
      rewardType: 'E',
      selectedEmployee: null,
      //awardDetail: '',
      imgSrc: null,
      image: null,
    };

    setRows((prev) => ({
      ...prev,
      awardInfo: [...prev.awardInfo, newRow],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResponse(null);

    const formattedData = {
      eventTitle: awardTitle,
      awardFreq: rows.awardFreq,
      awardInfo: rows.awardInfo.map((row) => ({
        awardName: row.awardName,
        rewardType: row.rewardType,
        selectedEmployee: row.selectedEmployee ? row.selectedEmployee.id : row.selectedEmployee,
        awardDetail: row.awardDetail || null,
        imgSrc: row.imgSrc || null,
      })),
    };



    try {
      const response = await axios.post('/api/hr/wall-of-fame/update', {
        formattedData,
      });
      if (response.data.status === 200) {
        setSubmitResponse({
          success: true,
          message: response.data.message || 'Submission successful!',
        });
        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to save data");
    } finally {
      setLoading(false);
    }

  };

   const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      // e.preventDefault(); // Only use this if you want to prevent Enter
      console.log('Enter pressed');
    }
  };

  return (
    <Grid container spacing={4}>
      <Grid item xs={12}>
        <Typography variant="h5" color="error" className="font-medium text-lg mb-4 text-center">{errormessageform}</Typography>
        <Typography variant="h5" color="success" className="font-medium text-lg mb-4 text-center">{formSuccess}</Typography>
        <Typography variant="h5" color="error" className="font-medium text-lg mb-4 text-center">{submitResponse?.message}</Typography>

      </Grid>
      <Grid item xs={12}>
        <FormLabel>Event Title</FormLabel>
        <TextField
          label="Event Title"
          value={awardTitle}
          onChange={(e) => setAwardTitle(e.target.value)}
          fullWidth
          sx={{ mt: 2 }}
        />
      </Grid>

      <Grid item xs={12}>
        <form onSubmit={handleSubmit}>
          <TableContainer component={Paper}>
            <Table>
              <TableHead className="bg-gradient-to-r from-primary to-purple-900">
                <TableRow>
                  <TableCell width="5%" className="text-white">Sr.</TableCell>
                  <TableCell className="text-white">Award Name</TableCell>
                  <TableCell width="15%" className="text-white">Selection</TableCell>
                  <TableCell width="25%" className="text-white">Recipient</TableCell>
                  <TableCell className="text-white">Picture</TableCell>
                  <TableCell width="5%" className="text-white">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.awardInfo.map((row, index) => (
                  <TableRow key={row.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <TextField
                        fullWidth
                        size="small"
                        value={row.awardName}
                        onChange={(e) => handleRowChange(row.id, 'awardName', e.target.value)}
                        autoComplete='off'
                        required
                      />
                    </TableCell>
                    <TableCell>
                      <RadioGroup
                        row
                        value={row.rewardType}
                        onChange={(e) => handleRowChange(row.id, 'rewardType', e.target.value)}
                      >
                        <FormControlLabel value="E" control={<Radio />} label="Employee" />
                        <FormControlLabel value="O" control={<Radio />} label="Other" />
                      </RadioGroup>
                    </TableCell>
                    <TableCell>
                      {row.rewardType === 'O' ? (
                        <TextField
                          fullWidth
                          size="small"
                          value={row.awardDetail || ''}
                          onChange={(e) => handleRowChange(row.id, 'awardDetail', e.target.value)}
                          autoComplete="off"
                          placeholder="Enter Other Heading"
                          required
                          multiline
                          maxRows={4}
                          onKeyDown={handleKeyDown}
                        />
                      ) : (
                        <>

                          <Autocomplete
                            options={employeeOptions}
                            getOptionLabel={(option) => option.label || ''}
                            //isOptionEqualToValue={(option, value) => option.id === value.id}
                            value={row.selectedEmployee}
                            //value={row.selectedEmployee != null ? employeeOptions.find((option) => option.id === row.selectedEmployee) : null}
                            //onChange={(e, val) => handleRowChange(row.id, 'selectedEmployee', val)}
                            onChange={(e, val) => handleRowChange(row.id, 'selectedEmployee', val)}
                            renderInput={(params) => (
                              <TextField {...params} size="small" label="Select Employee" />
                            )}
                            required
                          />

                        </>

                      )}
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box width={50} height={50} position="relative">

                          <div style={{ position: 'relative', width: '50px', height: '50px' }}>
                            {/* <Image
                              src={row.imgSrc
                                ? `${eventFilePath}/${row.imgSrc}`
                                : '/upload/event-gallery/image.jpg'}
                              alt="Award"
                              fill
                              style={{ borderRadius: 4, border: '1px solid #ccc', objectFit: 'cover' }}
                            /> */}
                            <img
                              src={row.imgSrc ? `/uploads/wall-of-fame/${awardFreq}/${row.imgSrc}` : '/upload/event-gallery/image.jpg'}
                              alt="Award"
                              width='100%'
                              style={{ borderRadius: 4, border: '1px solid #ccc', objectFit: 'cover' }}

                            />
                          </div>


                          {row.imgSrc !== null && (
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveImage(row.id)}
                              sx={{ position: 'absolute', top: -12, right: -12 }}
                            >
                              <i className="ri-close-circle-fill text-sm text-red-600" />
                            </IconButton>
                          )}
                        </Box>
                        <Button component="label" variant="contained" size="small" startIcon={<i className='ri-upload-cloud-2-line' />}>
                          Upload
                          <input hidden type="file" onChange={(e) => handleImageUpload(row.id, e)} />
                        </Button>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <IconButton onClick={() => deleteRow(row.id)}>
                        <i className="ri-delete-bin-line" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box mt={2} display="flex" justifyContent="end">
            <Button onClick={addNewRow} variant="outlined" startIcon={<i className="ri-add-line" />} className='mr-3'>
              Add Award
            </Button>
            <Button type="submit" variant="contained" >
              {submitting ? 'Submitting...' : 'Submit'}
            </Button>
          </Box>
        </form>
      </Grid>
    </Grid>
  );
};

export default AwardForm;
