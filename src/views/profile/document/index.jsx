"use client"

import React, { useState, useEffect, useRef } from 'react';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography, Divider } from '@mui/material';
import { Grid, FormLabel, FormControl, MenuItem, InputLabel, Select, TextField } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';

import FileUploadButton from '@/components/file-upload-button/FileUploadButton';
import axios from 'axios';

const Document = ({ userid }) => {
  //console.log(userid);

  const initialData = {
    employee_id: userid,
    category_id: 0,
    documentTitle: '',
    fileName: '',


  };
  const filePath = `/upload/employee-document-file/`
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [employeeId, setEmployeeId] = useState({ userid })

  const [newDocumentName, setNewDocumentName] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [errormessage, setErrorMessage] = useState('');

  const [successMessage, setSuccessMessage] = useState('');
  const [doccategory, setDoccategory] = useState([]);
  const [doc, setDoc] = useState([])
  const [errors, setErrors] = useState({})
  const [animate, setAnimate] = useState(false);
  const [animateTable, setAnimateTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [id, setiid] = useState("")

  const fetchdocCategory = async () => {
    try {
      const response = await axios.post('/api/hr/employee/common/document/get-category');
      const mappedData = Array.isArray(response.data)
        ? response.data.map(item => ({
          id: item.doctypeid,
          label: item.type_name,
        }))
        : [];

      setDoccategory(mappedData);


    } catch (error) {
      console.error('Error fetching doccategory:', error);
    }
  }

  const fetchdoc = async () => {
    try {
      const response = await axios.post('/api/hr/employee/common/document/get-documents', {
        userID: userid,
      });
      const mappedDoc = Array.isArray(response.data)
        ? response.data.map(item => ({
          id: item.edocid,
          category: item.type_name,
          documentname: item.document_name,
          fileName: item.file_name,
        }))
        : [];

      setDoc(mappedDoc);


    } catch (error) {
      console.error('Error fetching doccategory:', error);
    }
  }


  useEffect(() => {
    fetchdocCategory();
    fetchdoc();
    setTimeout(() => setAnimateTable(true), 100);
  }, [])


  const [formData, setFormData] = useState(initialData);


  const timeoutRef = useRef(null);

  const handleToggleUpload = () => {
    if (!showUpload) {
      setAnimate(false);
      //setAnimateTable(false);
      setTimeout(() => setAnimateTable(false), 100); // Delay to trigger re-render for animation
      setShowUpload(true);

      timeoutRef.current = setTimeout(() => {
        setAnimate(true);
        setTimeout(() => setAnimateTable(false), 100);

      }, 100);
    } else {
      clearTimeout(timeoutRef.current);
      setShowUpload(false);
      setAnimate(false);
      setTimeout(() => setAnimateTable(true), 100); // Delay to trigger re-render for animation
    }
  };



  const handleFileChange = async (event) => {
    const files = event.target.files;

    setErrorMessage('');
    setSuccessMessage('');

    if (files && files.length !== 0) {
      const selectedFile = files[0];
      const fileSizeInMB = selectedFile.size / (1024 * 1024);

      if (fileSizeInMB > 1) {
        setErrorMessage(<Stack sx={{ width: '100%' }} spacing={2}><Alert severity="error" className='mb-3'><Typography className='font-semibold text-center text-green-600'>File size exceeds 1 MB</Typography></Alert></Stack>);
        setTimeout(() => {
          setErrorMessage('');
        }, 4000)

        console.log('File size exceeds 1 MB');
        return;
      }

      const DocumentFormData = new FormData();
      DocumentFormData.append('fileName', selectedFile);

      try {
        const response = await axios.post('/api/hr/employee/common/document/upload-file', DocumentFormData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (response.status === 200) {
          setUploadedFiles({ id: Date.now(), name: response.data.fileName });
          setSuccessMessage(<Stack sx={{ width: '100%' }} spacing={2}><Alert severity="success" className='mb-3'><Typography className='font-semibold text-center text-green-600'>File uploaded successfully</Typography></Alert></Stack>);
          // console.log('File uploaded successfully');
          // console.log(formData);
          setFormData(prevData => ({ ...prevData, fileName: response.data.fileName }))
          setTimeout(() => {
            setSuccessMessage('');
          }, 4000)


        } else {
          setErrorMessage(response.data.error);
        }
      } catch (error) {
        console.error(error);
        setErrorMessage(<Stack sx={{ width: '100%' }} spacing={2}><Alert severity="error" className='mb-3'><Typography className='font-semibold text-center text-red-600'>Unable to upload file</Typography></Alert></Stack>);
        setTimeout(() => {
          setErrorMessage('');
        }, 3000)
      }
    }
  };

  const handleRemoveFile = async (fileName) => {
    try {
      const response = await axios.post('/api/hr/employee/common/document/remove-file', { fileName: uploadedFiles.name });

      if (response.status === 200) {
        setUploadedFiles('');
      } else {
        console.error('Error removing file:', response.data.message);
      }
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  };
  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // const handleFileUpload = (event) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     setUploadedFiles([...uploadedFiles, { id: Date.now(), name: file.name }]);
  //     setShowUpload(false);
  //   }
  // };
  const [open, setOpen] = React.useState(false);
  //const theme = useTheme();
  //const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClickOpen = ({ id }) => {
    setOpen(true);
    setiid(id)
    //console.log('sendid',id)
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDeleteDocument = async ({ id, fileName }) => {


    try {
      const response = await axios.post('/api/hr/employee/common/document/delete', {
        edocid: id,
        fileName: fileName,
      });
      console.log(response);
      if (response.status === 200) {
        setErrorMessage(<Stack sx={{ width: '100%' }} spacing={2}><Alert severity="error" className='mb-3'><Typography className='text-red-600 font-semibold text-center'>Document Deleted Successfully</Typography></Alert></Stack>);
        setLoading(true);
        setDoc([]);
        setOpen(false);
        setTimeout(() => {
          setErrorMessage('');
        }, 3000)
        // setTimeout(() => setAnimateTable(false), 50);
        // setTimeout(() => setAnimateTable(true), 100);

        fetchdoc();
        setTimeout(() => setAnimateTable(true), 100);
        //You can refresh the data list or remove the item from the UI here
      } else {
        console.error('Error removing file:', response.data.message);
      }
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior

    setFormData(prevData => ({ ...prevData, employee_id: employeeId }));
    setLoading(true);

    //console.log(formData); // Log the form data
    try {
      //console.log(formData);
      // return;
      const response = await axios.post("/api/hr/employee/common/document/save", formData);

      if (response.data.status === 200) {
        setLoading(false);
        handleToggleUpload();
        setSuccessMessage(<Stack sx={{ width: '100%' }} spacing={2}><Alert severity="success" className='mb-3'><Typography className='font-semibold text-center text-green-600'>Document Submitted successfully</Typography></Alert></Stack>);
        setFormData(prevData => ({ ...prevData, fileName: response.data.fileName }))
        setTimeout(() => {
          setSuccessMessage('');
        }, 4000)
        fetchdoc();
        setFormData(initialData);
        setUploadedFiles('');
        //window.location.reload();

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

  const DeleteConfirmationDialog = ({ id, fileName }) => {
    return (
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='responsive-dialog-title'
        //BackdropProps={{ style: { backgroundColor: '#00000020' } }}
        BackdropProps={{
          style: { backgroundColor: '#00000020' } // 12.5% transparent black
        }}
      >
        <DialogTitle id='responsive-dialog-title'>
          Are you sure to delete document?
        </DialogTitle>
        <DialogActions>
          <Button
            variant='contained'
            color='secondary'
            autoFocus
            onClick={() => handleDeleteDocument({ id, fileName })}
          >
            Yes
          </Button>
          <Button onClick={handleClose} autoFocus>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  return (
    <div>

      <Box className='flex justify-between items-center pt-6'>
        <Typography component='h4' className='font-bold text-xl text-gray-900'>Uploaded Files</Typography>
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
      <Box>
        {successMessage}
        {errormessage}
      </Box>
      {showUpload ? (
        <form
          onSubmit={handleSubmit}
          className={`p-6 rounded-2xl bg-white shadow-[0px_4px_6px_0px_rgba(0,_0,_0,_0.1)] mb-5 mt-1 font-bold text-2xl 
            transition-all duration-700 ease-in-out 
            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}

        >

          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12} >
              <Typography className='font-semibold text-primary text-xl text-center mb-3' > Upload Your Document</Typography>
              <Divider className='border-1 border-slate-400' />
            </Grid>
            <Grid item md={6} sm={12} xs={12} >
              <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'> Select Category</FormLabel>
              <FormControl fullWidth className='mt-3'>
                <InputLabel id='permission-label'>Category</InputLabel>
                <Select
                  value={formData.category_id}
                  label='Category'
                  onChange={(e) => {
                    const newValue = e.target.value;
                    handleFormChange('category_id', newValue);
                  }}

                  InputLabel={{
                    shrink: true,
                  }}
                  required
                >
                  <MenuItem key='0' value=''>Select One</MenuItem>

                  {doccategory.map((category, index) => (
                    <MenuItem key={index} value={category.id}>{category.label}</MenuItem>
                  ))}


                </Select>
              </FormControl>
              {/* Validation Error Message */}
              {errors.categories_id && (
                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonT-semibold text-sm '>
                  {errors.category_id}
                </Typography>
              )}
            </Grid>
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>Document Title</FormLabel>
              <TextField
                fullWidth
                value={formData.documentTitle}
                placeholder='Enter Title'
                label='Document Title'
                InputProps={{
                  required: true
                }}
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={e => handleFormChange('documentTitle', e.target.value)}
                className='mt-3'
                required
                autoComplete='off'
              //error={!!errors.title}
              //helperText={errors.title}
              />
              {/* Validation Error Message */}
              {errors.title && (
                <Typography color="error" variant="body2" sx={{ marginTop: '10px' }} className='fonr-semibold text-sm '>
                  {errors.title}
                </Typography>
              )}
            </Grid>
            <Grid item md={12} sm={12} xs={12} className='mt-3'>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg mb-3'>Upload Your Document</FormLabel>
              <Box className='mt-3'>
                {uploadedFiles != '' ? (
                  <Typography className='text-sm font-semibold text-primary mb-3'>

                    <span className='text-sm font-semibold text-gray-950 mb-3'>Uploaded File Name - </span> {uploadedFiles.name || " "}
                    <i
                      className='ri-close-circle-fill text-red-600 ml-2 cursor-pointer'
                      style={{ fontSize: '18px' }}
                      onClick={() => handleRemoveFile(uploadedFiles.name)}
                    />
                  </Typography>
                ) : (
                  <label
                    htmlFor="uploadFile1"
                    className="mb-5 bg-slate-50 text-slate-500 font-semibold text-base rounded-xl h-52 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto"
                  >
                    <Box>
                      <i className='ri-upload-cloud-2-line text-4xl font-semibold text-primary' />
                    </Box>
                    Upload file
                    <input
                      type="file"
                      id="uploadFile1"
                      className="hidden"
                      onChange={handleFileChange}
                      accept='.pdf,.png,.jpg,.jpeg'
                    />
                    <p className="text-xs font-medium text-slate-400 mt-2">
                      PDF, PNG, JPG, JPEG are allowed.
                    </p>
                  </label>
                )}
              </Box>

            </Grid>
          </Grid>
          <Box className='flex justify-end align-middle'>

            <Button variant='contained' className='mt-3' type='submit'> Submit Document</Button>

          </Box>
        </form>

      ) :
        (
          <>

            <TableContainer component={Paper} className={`transition-all duration-700 ease-in-out ${animateTable ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Table>
                <TableHead>
                  <TableRow className='bg-primary'>
                    <TableCell className='font-semibold text-base text-white'>Name</TableCell>
                    <TableCell className='font-semibold text-base text-white'>Categories</TableCell>
                    <TableCell align="right" className='font-semibold text-base text-white'>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {doc != '' ? (

                    doc.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell><Typography component='h3' className='capitalize font-medium'>{doc.documentname}</Typography></TableCell>
                        <TableCell><Typography component='h3' className='capitalize font-medium'>{doc.category}</Typography></TableCell>
                        <TableCell align="right">
                          <a href={`${filePath}${doc.fileName}`} download={`${doc.fileName}`}>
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
                          <Button
                            variant="contained"
                            color="error"
                            onClick={() => handleClickOpen({ id: doc.id })}
                            startIcon={<i className="ri-delete-bin-line" />}
                            style={{ marginRight: 5 }}
                            size="small"
                          >
                            Delete
                          </Button>
                          <DeleteConfirmationDialog id={id} fileName={doc.fileName} />


                        </TableCell>
                      </TableRow>
                    ))

                  ) : <TableRow><TableCell colSpan={3}><Typography className='text-center p-3 font-medium'>No Document Available here</Typography></TableCell></TableRow>}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )
      }



    </div>
  );
};

export default Document;
