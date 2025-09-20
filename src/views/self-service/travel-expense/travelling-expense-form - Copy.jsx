'use client';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';

import { FormControl, Select, MenuItem, InputLabel, TextField, Button, Grid, Typography, Box, FormLabel, Divider, Card, CardContent } from '@mui/material';
import axios from 'axios';

import dayjs from 'dayjs';

import { styled } from '@mui/material/styles';

import Loader from '@/components/loder';


import DynamicDatePicker from '@/components/date-picker/datePicker'

const SectionHeader = ({ children }) => (
  <Typography variant="h6" gutterBottom className="mt-4 font-semibold sm:text-base md:text-xl text-primary">
    {children}
  </Typography>
);

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const TravelExpenseForm = ({ journyModes }) => {
  const InitData = {
    from_date: '',
    to_date: '',
    total_duration: '',
    travelDetails: [{ from: '', to: '', journeyDate: '', modeClass: '', fare: '', amount: '', journy_mode_id: '', journy_sub_mode_id: '', km_run: '', ta_per_km: '', travellingfile: '' }],
    boardingLodging: [{ place: '', duration: '', bording_total: '', boardinglodgingfile: '' }],
    conveyance: [{ source_place: '', destination_place: '', expenses: '', conveyancefile: '' }],
    miscellaneous: [{ miscellaneousamount: '', miscellaneousfile: '' }],
    total_amount: ''
  }

  const router = useRouter()
  const [totalVal, setToatalVal] = useState(0);
  const [usefullname, setuserFullName] = useState('');
  const [useremployeecode, setuserEmployeeCode] = useState('');
  const [ReportingSAPEmpId, setuserReportingSAPEmpId] = useState("")
  const [userJobTitle, setuserJobTitle] = useState('');
  const [errormessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState("");
  const [travellingfile, settravellingfile] = useState("")
  const [boardinglodgingfile, setboardinglodgingfile] = useState("")
  const [conveyancefile, setconveyancefile] = useState("")
  const [miscellaneousfile, setmiscellaneousfile] = useState("")
  const [travelDetailsSuccessMessage, settravelDetailsSuccessMessage] = useState("")
  const [boardingLodgingSuccessMessage, setboardingLodgingSuccessMessage] = useState("")
  const [conveyanceSuccessMessage, setconveyanceSuccessMessage] = useState("")
  const [miscellaneousSuccessMessage, setmiscellaneousSuccessMessage] = useState("")
  const [travelDetailsErrorMessage, settravelDetailsErrorMessage] = useState("")
  const [boardingLodgingErrorMessage, setboardingLodgingErrorMessage] = useState("")
  const [conveyanceErrorMessage, setconveyanceErrorMessage] = useState("")
  const [miscellaneousErrorMessage, setmiscellaneousErrorMessage] = useState("")
  const [username, setusername] = useState("")
  const [userHrHead, setuserHrHead] = useState("")
  const [formsucces, setformsucces] = useState("")
  const [travelDetailsindex, settravelDetailsindex] = useState("")
  const [boardinglodgingindex, setboardinglodgingindex] = useState("")
  const [conveyanceindex, setconveyanceindex] = useState("")
  const [miscellaneousindex, setmiscellaneousindex] = useState("")
  const token = JSON.parse(window.localStorage.getItem('tokenData'));
  const [loading, setLoading] = useState(false);
  const [journy_mode_id, setjourny_mode_id] = useState(0);
  const [journy_sub_mode_id, setjourny_sub_mode_id] = useState(0);
  const [subModeOprtions, setsubModeOprtions] = useState([]);

  const handleModeChange = async (e, section, index) => {
    if (section === 'travelDetails' && index !== null) {
      setFormData((prev) => {
        const updatedDetails = [...prev.travelDetails];

        updatedDetails[index].amount = 0;
        updatedDetails[index].fare = 0;
        updatedDetails[index].km_run = 0;

        return { ...prev, travelDetails: updatedDetails };
      });
    }

    handleChange(e, section, index);
    const selectedModeId = e.target.value;

    setjourny_sub_mode_id(selectedModeId);

    if (!selectedModeId) {
      // Clear subModes if no mode is selected
      setsubModeOprtions([]);
      setjourny_sub_mode_id(selectedModeId);

      return;
    }

    try {
      // Call the API to get journey sub modes based on the selected mode id
      const response = await axios.post(`/api/get-submode-of-journey`, { jour_type_id: selectedModeId });

      if (response.status === 200) {
        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.jour_type_id,
            ta_per_km: item.ta_per_km,
            label: item.journy_type_name
          }))
          : []

        setsubModeOprtions(mappedData);
      } else {
        setsubModeOprtions([]);
      }
    } catch (error) {
      console.error("Error fetching journey sub modes", error);
      setsubModeOprtions([]);
    }
  };

  const handleSubModeChange = (e, section, index) => {
    if (section === 'travelDetails' && index !== null) {
      setFormData((prev) => {
        const updatedDetails = [...prev.travelDetails];

        updatedDetails[index].amount = 0;
        updatedDetails[index].fare = 0;
        updatedDetails[index].km_run = 0;

        return { ...prev, travelDetails: updatedDetails };
      });
    }

    handleChange(e, section, index);
    const selectedSubModeId = e.target.value;

    if (!selectedSubModeId) return;

    // Find the sub mode option based on the selected id
    const selectedSubMode = subModeOprtions.find(
      (sub) => Number(sub.id) === Number(selectedSubModeId)
    );

    if (selectedSubMode) {
      // Update only the ta_per_km for the current travelDetails row
      setFormData((prev) => {
        const updatedDetails = [...prev.travelDetails];

        updatedDetails[index].ta_per_km = selectedSubMode.ta_per_km;

        // Do not update amount here; amount will be calculated when km_run is changed.
        return { ...prev, travelDetails: updatedDetails };
      });
    }
  };

  useEffect(() => {
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserEmployeeCode(token.username);
    setuserJobTitle(token.userJobTitle);
    setuserReportingSAPEmpId(token.userReportingSAPEmpId)
    setusername(token.username)
    setuserHrHead(token.userHrHead)
  }, [])



  const [formData, setFormData] = useState(InitData);

  useEffect(() => {
    if (formData.from_date && formData.to_date) {
      // Calculate the duration using dayjs
      const duration = dayjs(formData.to_date, "DD/MM/YYYY").diff(dayjs(formData.from_date, "DD/MM/YYYY"), 'day') + 1;

      setFormData(prev => ({ ...prev, total_duration: duration }));
    } else {
      setFormData(prev => ({ ...prev, total_duration: '' }));
    }
  }, [formData.from_date, formData.to_date]);



  const formValidation = (formData) => {
    const data = { ...formData };
    let valid = true;


    for (let index = 0; index < data.travelDetails.length; index++) {
      const travelDetail = data.travelDetails[index];


      if (travelDetail.fare <= 0) {
        data.travelDetails[index].farevalid = "Fare must be a positive number greater than zero";
        valid = false;
      } else {
        data.travelDetails[index].farevalid = "";
        valid = true;
      }


      if (travelDetail.amount <= 0) {
        data.travelDetails[index].amountvalid = "Amount must be a positive number greater than zero";
        valid = false;
      } else {
        data.travelDetails[index].amountvalid = "";
        valid = true;
      }
    }


    for (let index = 0; index < data.boardingLodging.length; index++) {
      const lodging = data.boardingLodging[index];

      if (lodging.bording_total <= 0) {
        data.boardingLodging[index].bording_totalvalid = "Expenses must be a positive number";
        valid = false;
      } else {
        data.boardingLodging[index].bording_totalvalid = "";
        valid = true;
      }

      if (lodging.withoutSupporting <= 0) {
        data.boardingLodging[index].withoutSupportingvalid = "Expenses must be a positive number";
        valid = false;
      } else {
        data.boardingLodging[index].withoutSupportingvalid = "";
        valid = true
      }
    }


    for (let index = 0; index < data.conveyance.length; index++) {
      const conveyance = data.conveyance[index];

      if (conveyance.expenses <= 0) {
        data.conveyance[index].expensesvalid = "Expenses must be a positive number";
        valid = false;
      } else {
        data.conveyance[index].expensesvalid = "";
        valid = true
      }
    }


    for (let index = 0; index < data.miscellaneous.length; index++) {
      const misc = data.miscellaneous[index];

      if (misc.miscellaneousamount <= 0) {
        data.miscellaneous[index].miscellaneousamountvalid = "Miscellaneous amount must be a positive number";
        valid = false;
      } else {
        data.miscellaneous[index].miscellaneousamountvalid = "";
        valid = true
      }
    }

    setFormData(data);

    return valid;
  };

  const updateDates = (data) => {
    return {
      ...data,
      from_date: data.from_date ? dayjs(data.from_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      to_date: data.to_date ? dayjs(data.to_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      journy_date: data.journy_date ? dayjs(data.journy_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      travelDetails: data.travelDetails.map(item => ({
        ...item,
        journeyDate: item.journeyDate ? dayjs(item.journeyDate, "DD-MM-YYYY").format("YYYY-MM-DD") : ""
      }))
    };
  };

  const handleChange = (e, section, index = null) => {
    const { name, value } = e.target;

    // Set the index for different sections as in your original code.
    settravelDetailsindex(index);
    setboardinglodgingindex(index);
    setconveyanceindex(index);
    setmiscellaneousindex(index);

    if (section === 'travelDetails' && index !== null) {
      setFormData((prev) => {
        const updatedDetails = [...prev.travelDetails];

        updatedDetails[index][name] = value;


        // If the changed field is km_run, update the amount using ta_per_km
        if (name === 'km_run') {
          const kmRun = Number(value);
          const taPerKm = Number(updatedDetails[index].ta_per_km || 0);

          updatedDetails[index].amount = taPerKm * kmRun;
        }

        if (name === 'fare') {
          const fare = Number(value);

          updatedDetails[index].amount = fare;
        }

        return { ...prev, travelDetails: updatedDetails };
      });
    } else if (section === 'miscellaneous') {
      setFormData((prev) => {
        const updatedMisc = [...prev[section]];

        updatedMisc[index][name] = value;

        return { ...prev, [section]: updatedMisc };
      });
    } else if (index !== null) {
      setFormData((prev) => {
        const updatedSection = [...prev[section]];

        updatedSection[index][name] = value;

        return { ...prev, [section]: updatedSection };
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };


  // Add new row for Travel Details, Boarding & Lodging, Conveyance, or Miscellaneous
  const addRow = (section) => {
    setFormData((prev) => {
      const updatedSection = [...prev[section]];

      if (section === 'travelDetails') {
        updatedSection.push({ from: '', to: '', journeyDate: '', modeClass: '', fare: '', amount: '', journy_mode_id: '', journy_sub_mode_id: '', km_run: '', ta_per_km: '', travellingfile: '' });
      } else if (section === 'boardingLodging') {
        updatedSection.push({ place: '', duration: '', bording_total: '', boardinglodgingfile: '' });
      } else if (section === 'conveyance') {
        updatedSection.push({ source_place: '', destination_place: '', expenses: '', conveyancefile: '' });
      } else if (section === 'miscellaneous') {
        updatedSection.push({ miscellaneousamount: '', miscellaneousfile: '' });
      }


      return { ...prev, [section]: updatedSection };
    });
  };

  const handleFileChangetraveldetails = async (event, index) => {
    const files = event.target.files;

    settravelDetailsErrorMessage('');
    settravelDetailsSuccessMessage('');

    if (files && files.length !== 0) {
      const newFileNames = [];

      // Loop through each selected file
      for (const file of files) {
        const fileSizeInMB = file.size / (1024 * 1024);

        if (fileSizeInMB > 1) {
          settravelDetailsErrorMessage('File size exceeds 1 MB');

          return;
        }

        const Travellingformdata = new FormData();

        Travellingformdata.append('travellingfile', file);

        try {
          // Submit file to the API
          const response = await axios.post('/api/self-service/travelling-expenses/upload-file',
            Travellingformdata,
            {
              headers: { 'Content-Type': 'multipart/form-data' },
            }
          );

          if (response.status === 200) {
            newFileNames.push(response.data.fileName);
          } else {
            settravelDetailsErrorMessage('File upload failed');

            return;
          }
        } catch (error) {
          console.error(error);
          settravelDetailsErrorMessage('Unable to upload file');

          return;
        }
      }

      // Update the travelDetails row with the new file names.
      setFormData(prevData => {
        const updatedTravelDetails = [...prevData.travelDetails];


        // Ensure travellingfile is an array
        if (!Array.isArray(updatedTravelDetails[index].travellingfile)) {
          updatedTravelDetails[index].travellingfile = [];
        }

        updatedTravelDetails[index].travellingfile = [
          ...updatedTravelDetails[index].travellingfile,
          ...newFileNames,
        ];

        return { ...prevData, travelDetails: updatedTravelDetails };
      });

      settravelDetailsSuccessMessage('File(s) uploaded successfully');
    }
  };


  const handleFileChangeboardinglodging = async (event, index) => {
    const files = event.target.files;

    setboardingLodgingErrorMessage('');
    setboardingLodgingSuccessMessage('');

    if (files && files.length !== 0) {
      const newFileNames = [];

      // Loop through each selected file
      for (const file of files) {
        const fileSizeInMB = file.size / (1024 * 1024);

        if (fileSizeInMB > 1) {
          setboardingLodgingErrorMessage('File size exceeds 1 MB');

          return;
        }

        const formDataObj = new FormData();

        formDataObj.append('travellingfile', file);

        try {
          // Submit file to the API
          const response = await axios.post(
            '/api/self-service/travelling-expenses/upload-file',
            formDataObj,
            { headers: { 'Content-Type': 'multipart/form-data' } }
          );

          if (response.status === 200) {
            newFileNames.push(response.data.fileName);
          } else {
            setboardingLodgingErrorMessage('File upload failed');

            return;
          }
        } catch (error) {
          console.error(error);
          setboardingLodgingErrorMessage('Unable to upload file');

          return;
        }
      }

      // Update the boardingLodging row with the new file names.
      setFormData(prevData => {
        const updatedBoarding = [...prevData.boardingLodging];


        // Ensure boardinglodgingfile is an array
        if (!Array.isArray(updatedBoarding[index].boardinglodgingfile)) {
          updatedBoarding[index].boardinglodgingfile = [];
        }

        updatedBoarding[index].boardinglodgingfile = [
          ...updatedBoarding[index].boardinglodgingfile,
          ...newFileNames,
        ];

        return { ...prevData, boardingLodging: updatedBoarding };
      });

      setboardingLodgingSuccessMessage('File(s) uploaded successfully');
    }
  };

  const handleFileChangeconveyance = async (event, index) => {
    const files = event.target.files;

    setconveyanceErrorMessage('');
    setconveyanceSuccessMessage('');

    if (files && files.length !== 0) {
      const newFileNames = [];

      for (const file of files) {
        const fileSizeInMB = file.size / (1024 * 1024);

        if (fileSizeInMB > 1) {
          setconveyanceErrorMessage('File size exceeds 1 MB');

          return;
        }

        const formDataObj = new FormData();

        formDataObj.append('travellingfile', file);

        try {
          const response = await axios.post(
            '/api/self-service/travelling-expenses/upload-file',
            formDataObj,
            { headers: { 'Content-Type': 'multipart/form-data' } }
          );

          if (response.status === 200) {
            newFileNames.push(response.data.fileName);
          } else {
            setconveyanceErrorMessage('File upload failed');

            return;
          }
        } catch (error) {
          console.error(error);
          setconveyanceErrorMessage('Unable to upload file');

          return;
        }
      }

      setFormData(prevData => {
        const updatedConveyance = [...prevData.conveyance];

        if (!Array.isArray(updatedConveyance[index].conveyancefile)) {
          updatedConveyance[index].conveyancefile = [];
        }

        updatedConveyance[index].conveyancefile = [
          ...updatedConveyance[index].conveyancefile,
          ...newFileNames,
        ];

        return { ...prevData, conveyance: updatedConveyance };
      });

      setconveyanceSuccessMessage('File(s) uploaded successfully');
    }
  };



  const handleFileChangemiscellaneous = async (event, index) => {
    const files = event.target.files;

    setmiscellaneousErrorMessage('');
    setmiscellaneousSuccessMessage('');

    if (files && files.length !== 0) {
      const newFileNames = [];

      for (const file of files) {
        const fileSizeInMB = file.size / (1024 * 1024);

        if (fileSizeInMB > 1) {
          setmiscellaneousErrorMessage('File size exceeds 1 MB');

          return;
        }

        const formDataObj = new FormData();

        formDataObj.append('travellingfile', file);

        try {
          const response = await axios.post(
            '/api/self-service/travelling-expenses/upload-file',
            formDataObj,
            { headers: { 'Content-Type': 'multipart/form-data' } }
          );

          if (response.status === 200) {
            newFileNames.push(response.data.fileName);
          } else {
            setmiscellaneousErrorMessage('File upload failed');

            return;
          }
        } catch (error) {
          console.error(error);
          setmiscellaneousErrorMessage('Unable to upload file');

          return;
        }
      }

      setFormData(prevData => {
        const updatedMisc = [...prevData.miscellaneous];

        if (!Array.isArray(updatedMisc[index].miscellaneousfile)) {
          updatedMisc[index].miscellaneousfile = [];
        }

        updatedMisc[index].miscellaneousfile = [
          ...updatedMisc[index].miscellaneousfile,
          ...newFileNames,
        ];

        return { ...prevData, miscellaneous: updatedMisc };
      });

      setmiscellaneousSuccessMessage('File(s) uploaded successfully');
    }
  };


  const removeRow = (section) => {
    setFormData((prev) => {
      const updatedSection = [...prev[section]];

      if (updatedSection.length > 1) {
        updatedSection.pop();
      }

      return { ...prev, [section]: updatedSection };
    });
  };

  useEffect(() => {
    // Calculate the total for each section, converting string values to numbers.
    const travelTotal = formData.travelDetails.reduce(
      (acc, row) => acc + Number(row.amount || 0),
      0
    );

    const boardingTotal = formData.boardingLodging.reduce(
      (acc, row) => acc + Number(row.bording_total || 0),
      0
    );

    const conveyanceTotal = formData.conveyance.reduce(
      (acc, row) => acc + Number(row.expenses || 0),
      0
    );

    const miscTotal = formData.miscellaneous.reduce(
      (acc, row) => acc + Number(row.miscellaneousamount || 0),
      0
    );

    // Compute the new total amount
    const newTotal = travelTotal + boardingTotal + conveyanceTotal + miscTotal;

    // Only update if the new total is different (converting formData.total_amount to a number)
    if (newTotal !== Number(formData.total_amount)) {
      setFormData((prev) => ({
        ...prev,
        total_amount: newTotal.toString()
      }));
    }
  }, [
    JSON.stringify(formData.travelDetails),
    JSON.stringify(formData.boardingLodging),
    JSON.stringify(formData.conveyance),
    JSON.stringify(formData.miscellaneous)
  ]);



  const handleSubmit = async (e) => {
    e.preventDefault();
    formData.employee_id = token.username;
    formData.module_id = 19;
    formData.userBusinessUnitId = token.userBusinessUnitId;
    formData.userFunctionHead = token.userFunctionHead;
    formData.userDepartmentHead = token.userDepartmentHead;
    formData.userSectionHead = token.userSectionHead;
    const updatedFormData = updateDates(formData);

    try {

      setLoading(true);
      setSuccessMessage('');
      setErrorMessage('');
      const response = await axios.post("/api/self-service/travelling-expenses/save", updatedFormData);

      if (response.data.status === 200) {
        setLoading(false);
        setSuccessMessage(response.data.message);

        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);
        router.push("/self-service/travel-expense/add")
      } else {
        setLoading(false);
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      setErrorMessage("Unable to save data");
    } finally {
      setLoading(false);
    }


  };


  const handleclick = (section, index, fileName) => {
    handleRemoveFile(section, index, fileName);
  };


  const handleRemoveFile = async (section, index, fileName) => {
    try {
      const response = await axios.post('/api/self-service/travelling-expenses/remove-file', { fileName: fileName });

      if (response.status === 200) {
        if (section === "travelDetails") {
          // For travelDetails, assume travellingfile is an array of file names
          setFormData(prevData => {
            const updatedTravelDetails = [...prevData.travelDetails];

            updatedTravelDetails[index].travellingfile = updatedTravelDetails[index].travellingfile.filter(f => f !== fileName);

            return { ...prevData, travelDetails: updatedTravelDetails };
          });
        } else if (section === "boardingLodging") {
          // If boarding lodging supports only one file, clear it (or adjust if it's an array)
          setFormData(prevData => {
            const updatedBoarding = [...prevData.boardingLodging];

            updatedBoarding[index].boardinglodgingfile = updatedBoarding[index].boardinglodgingfile.filter(f => f !== fileName);

            return { ...prevData, boardingLodging: updatedBoarding };
          });
        } else if (section === "conveyance") {
          setFormData(prevData => {
            const updatedConveyance = [...prevData.conveyance];

            updatedConveyance[index].conveyancefile = updatedConveyance[index].conveyancefile.filter(f => f !== fileName);

            return { ...prevData, conveyance: updatedConveyance };
          });
        } else if (section === "miscellaneous") {
          setFormData(prevData => {
            const updatedMisc = [...prevData.miscellaneous];

            updatedMisc[index].miscellaneousfile = updatedMisc[index].miscellaneousfile.filter(f => f !== fileName);

            return { ...prevData, miscellaneous: updatedMisc };
          });
        }
      } else {
        console.error("Error removing file:", response.data.message);
      }
    } catch (error) {
      console.error("Failed to delete file:", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Box className='md:m-5 sm:mx-0 md:p-5 sm:p-2'>
      <Box>
        <Typography variant="h5" gutterBottom className="mb-5 font-bold text-primary text-xl">
          Travelling Expenses Bill
        </Typography>
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
        <Box component="form" onSubmit={handleSubmit} className='border md:px-10 px-4 py-6  rounded-md bg-white'>
          <SectionHeader>Employee Details</SectionHeader>
          <Grid container spacing={5}>

            {/* Employee Details */}
            <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
              <Divider component="div" />
            </Grid>
            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Name</FormLabel>
              <TextField className='mt-3' label="Name of Employee" name="name" value={usefullname} fullWidth
                autoComplete='off' inputProps={{ readOnly: true }} required />
            </Grid>
            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
              <TextField className='mt-3' label="Designation" name="designation" value={userJobTitle} fullWidth
                autoComplete='off' inputProps={{ readOnly: true }} required />
            </Grid>

            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From Date</FormLabel>
              <Box className='mt-3'>
                <DynamicDatePicker

                  // defaultValue="2023-12-19"
                  name='from_date'
                  label="From Date"

                  // value={formData.to_date || ""}
                  //inputProps={{ format: 'YYYY/MM/DD' }}
                  onChange={(e) => handleChange(e, 'from_date', null)}
                  required
                />
              </Box>
            </Grid>

            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To Date</FormLabel>

              <Box className='mt-3'>
                <DynamicDatePicker

                  // defaultValue="2023-12-19"
                  name='to_date'
                  label="To Date"
                  onChange={(e) => handleChange(e, 'to_date', null)}
                  required
                />
              </Box>
            </Grid>
            <Grid item md={6} sm={6} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration (Days)</FormLabel>
              <TextField className='mt-3' label="Duration (Days)" fullWidth
                autoComplete='off'
                value={formData.total_duration || "Days"}

                inputProps={{ readOnly: true }} />
            </Grid>

            {/* Travel Details */}
            <Grid item xs={12} spacing={4}>
              <SectionHeader>Destination Details</SectionHeader>
              <Grid container spacing={5}>
                {formData.travelDetails.map((travel, index) => (
                  <React.Fragment key={index}>
                    <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                      <Divider component="div" />
                    </Grid>
                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From</FormLabel>
                      <TextField className='mt-3' label="From" name="from" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required />
                    </Grid>
                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>
                      <TextField className='mt-3' label="To" name="to" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required />
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Date</FormLabel>
                      <Box className='mt-3'>
                        <DynamicDatePicker
                          name='journeyDate'
                          label="Journey Date"
                          onChange={(e) => handleChange(e, 'travelDetails', index)}
                          required
                        />
                      </Box>
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode & Class</FormLabel>
                      <TextField className='mt-3' label="Mode & Class" name="modeClass" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required />
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode Of Journey</FormLabel>
                      <FormControl fullWidth className='mt-3'>
                        <InputLabel id='permission-label'>Journey Type</InputLabel>
                        <Select
                          name="journy_mode_id"
                          value={travel.journy_mode_id}
                          label='journy Type'
                          onChange={(e) => {

                            handleModeChange(e, 'travelDetails', index)
                          }}
                          InputLabel={{
                            shrink: true,
                          }}
                          required
                        >
                          <MenuItem key='0' value=''>Select One</MenuItem>

                          {journyModes.map((jm, index) => (
                            <MenuItem key={index} value={jm.id}>{jm.label}</MenuItem>
                          ))}


                        </Select>
                      </FormControl>

                    </Grid>

                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Class Of Journey | Vehicle Type</FormLabel>
                      <FormControl fullWidth className='mt-3'>
                        <InputLabel id='permission-label'>Class Of Journy</InputLabel>
                        <Select
                          name="journy_sub_mode_id"
                          value={travel.journy_sub_mode_id}
                          label='Class Of Journy'
                          onChange={(e) => {
                            handleSubModeChange(e, 'travelDetails', index);
                          }}
                          InputLabel={{
                            shrink: true,
                          }}
                          required
                        >
                          <MenuItem key='0' value=''>Select One</MenuItem>
                          {subModeOprtions.map((jm2, index) => (
                            <MenuItem key={index} value={jm2.id}>{jm2.label}</MenuItem>
                          ))}


                        </Select>
                      </FormControl>

                    </Grid>


                    {travel.journy_mode_id && Number(travel.journy_mode_id) === 4 ? (
                      <Grid item md={6} sm={12} xs={12} className='mb-2'>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total KM</FormLabel>
                        <TextField className='mt-3' label="Total KM" type='text' name="km_run" fullWidth
                          autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} />
                      </Grid>
                    ) : (

                      <Grid item md={6} sm={12} xs={12} className='mb-2'>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Fare</FormLabel>
                        <TextField className='mt-3' label="Fare (₹)" type='number' name="fare" fullWidth
                          autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.fare} />
                        <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{travel.farevalid}</Typography>
                      </Grid>
                    )}



                    <Grid item md={6} sm={12} xs={12} className='mb-2'>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount</FormLabel>
                      <TextField className='mt-3'
                        label="Total Amount (₹)"
                        type='number'
                        name="amount"
                        value={travel.amount}
                        fullWidth
                        autoComplete='off'
                        InputLabelProps={{ shrink: true }}
                        onChange={(e) => handleChange(e, 'travelDetails', index)} required />
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{travel.amountvalid}</Typography>


                      <input
                        type="hidden"
                        name="ta_per_km"
                        fullWidth
                        autoComplete="off"
                        value={travel.ta_per_km || ''}
                        onChange={(e) => handleChange(e, 'travelDetails', index)}
                      />
                    </Grid>




                    <Grid item xs={12}>
                      <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                        {formData.travelDetails[index].travellingfile &&
                          formData.travelDetails[index].travellingfile.map((file, idx) => (
                            <div key={idx}>
                              {file}
                              <span
                                style={{ cursor: 'pointer', fontSize: '6px' }}
                                onClick={() => handleclick("travelDetails", index, file)}
                              >
                                <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                              </span>
                            </div>
                          ))
                        }
                      </Typography>
                      <Button
                        component="label"
                        variant="contained"
                        required
                        tabIndex={-1}
                        startIcon={<i className='ri-upload-cloud-2-line' />}
                      >
                        Upload files
                        <VisuallyHiddenInput
                          type="file"
                          name='travellingfile'
                          onChange={(e) => handleFileChangetraveldetails(e, index)}
                          accept="application/pdf,image/png, image/jpg, image/jpeg"
                        />
                      </Button>
                      <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file (Max 1MB)</div>
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
                        {travelDetailsErrorMessage}
                      </Typography>

                    </Grid>
                  </React.Fragment>

                ))}

              </Grid>
              <Box className='flex justify-end'>
                <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('travelDetails')}>
                  <i className='ri-add-circle-line mr-2 text-base' /> Add More
                </Button>
                {
                  formData.travelDetails.length > 1 ? <Button
                    type="button"
                    variant="outlined"
                    color="secondary"
                    onClick={() => removeRow('travelDetails')}
                    className='mt-4 ml-2'
                  > <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry  </Button> : ""

                }

              </Box>
            </Grid>

            {/* Boarding & Lodging */}
            <Grid item xs={12}>
              <SectionHeader>Boarding & Lodging</SectionHeader>
              <Grid container spacing={5}>
                {formData.boardingLodging.map((boarding, index) => (
                  <React.Fragment key={index}>
                    <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                      <Divider component="div" />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place</FormLabel>
                      <TextField className='mt-3' label="Place" name="place" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration of Stay</FormLabel>
                      <TextField className='mt-3' label="Duration of Stay" name="duration" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total (₹)</FormLabel>
                      <TextField className='mt-3' label="Total (₹)" type='number' name="bording_total" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} value={boarding.bording_total} required />
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boarding.bording_totalvalid}</Typography>
                    </Grid>

                    <Grid item xs={12}>
                      <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                        {formData.boardingLodging[index].boardinglodgingfile &&
                          formData.boardingLodging[index].boardinglodgingfile.map((file, idx) => (
                            <div key={idx}>
                              {file}
                              <span
                                style={{ cursor: 'pointer', fontSize: '6px' }}
                                onClick={() => handleclick("boardingLodging", index, file)}
                              >
                                <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                              </span>
                            </div>
                          ))
                        }
                      </Typography>
                      <Button
                        component="label"

                        variant="contained"
                        required
                        tabIndex={-1}
                        startIcon={<i className='ri-upload-cloud-2-line' />}
                      >
                        Upload files
                        <VisuallyHiddenInput
                          type="file"
                          onChange={(e) => handleFileChangeboardinglodging(e, index)}
                          accept="application/pdf,image/png, image/jpg, image/jpeg"


                        />
                      </Button>
                      <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boardingLodgingErrorMessage}</Typography>

                    </Grid>
                  </React.Fragment>
                ))}
              </Grid>
              <Box className='flex justify-end'>
                <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('boardingLodging')}>
                  <i className='ri-add-circle-line mr-2 text-base' /> Add More
                </Button>
                {formData.boardingLodging.length > 1 && (
                  <Button
                    type="button"
                    variant="outlined"
                    color="secondary"
                    onClick={() => removeRow('boardingLodging')}
                    className='mt-4 ml-2'
                  >
                    <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                  </Button>
                )}
              </Box>

            </Grid>

            {/* Conveyance */}
            <Grid item xs={12}>
              <SectionHeader>Conveyance</SectionHeader>
              <Grid container spacing={5}>
                {formData.conveyance.map((conv, index) => (
                  <React.Fragment key={index}>
                    <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                      <Divider component="div" />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Source</FormLabel>
                      <TextField className='mt-3' label="Source" name="source_place" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Destination</FormLabel>
                      <TextField className='mt-3' label="Destination" name="destination_place" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Expenses (₹)</FormLabel>
                      <TextField className='mt-3' label="Expenses (₹)" type='number' name="expenses" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required />
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{conv.expensesvalid}</Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                        {formData.conveyance[index].conveyancefile &&
                          formData.conveyance[index].conveyancefile.map((file, idx) => (
                            <div key={idx}>
                              {file}
                              <span
                                style={{ cursor: 'pointer', fontSize: '6px' }}
                                onClick={() => handleclick("conveyance", index, file)}
                              >
                                <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                              </span>
                            </div>
                          ))
                        }
                      </Typography>
                      <Button
                        component="label"

                        variant="contained"
                        required
                        tabIndex={-1}
                        startIcon={<i className='ri-upload-cloud-2-line' />}
                      >
                        Upload files
                        <VisuallyHiddenInput
                          type="file"
                          onChange={(e) => handleFileChangeconveyance(e, index)}
                          accept="application/pdf,image/png, image/jpg, image/jpeg"
                          multiple

                        />
                      </Button>
                      <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{conveyanceErrorMessage}</Typography>

                    </Grid>
                  </React.Fragment>
                ))}
              </Grid>
              <Box className='flex justify-end'>
                <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('conveyance')}>
                  <i className='ri-add-circle-line mr-2 text-base' /> Add More
                </Button>
                {
                  formData.conveyance.length > 1 && (
                    <Button
                      type="button"
                      variant="outlined"
                      color="secondary"
                      onClick={() => removeRow('conveyance')}
                      disabled={formData.conveyance.length === 1}
                      className='mt-4 ml-2'
                    >
                      <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                    </Button>
                  )
                }


              </Box>
            </Grid>

            {/* Miscellaneous */}
            <Grid item xs={12}>
              <SectionHeader>Miscellaneous</SectionHeader>
              <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                <Divider component="div" />
              </Grid>
              <Grid container spacing={5}>
                {formData.miscellaneous.map((misc, index) => (
                  <Grid item xs={12} key={index}>
                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Miscellaneous</FormLabel>
                    <TextField className='mt-3' label={`Miscellaneous ${index + 1}`} fullWidth
                      autoComplete='off' type='number' name="miscellaneousamount" onChange={(e) => handleChange(e, 'miscellaneous', index)} required />
                    <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{misc.miscellaneousamountvalid}</Typography>
                    <Grid item xs={12} className='mt-2 mb-3'>
                      <Typography sx={{ color: 'green', textAlign: 'left', marginTop: 3, fontWeight: 600 }}>
                        {formData.miscellaneous[index].miscellaneousfile &&
                          formData.miscellaneous[index].miscellaneousfile.map((file, idx) => (
                            <div key={idx}>
                              {file}
                              <span
                                style={{ cursor: 'pointer', fontSize: '6px' }}
                                onClick={() => handleclick("miscellaneous", index, file)}
                              >
                                <i className="ri-close-circle-fill text-red-600" style={{ fontSize: '18px' }} />
                              </span>
                            </div>
                          ))
                        }
                      </Typography>
                      <Button
                        component="label"

                        variant="contained"
                        required
                        tabIndex={-1}
                        startIcon={<i className='ri-upload-cloud-2-line' />}
                      >
                        Upload files
                        <VisuallyHiddenInput

                          type="file"
                          onChange={(e) => handleFileChangemiscellaneous(e, index)}
                          multiple
                          accept="application/pdf,image/png, image/jpg, image/jpeg"

                        />

                      </Button>
                      <div className='text-gray-500 mt-3'>Upload only .pdf, .png, .jpg, .jpeg file</div>
                      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{miscellaneousErrorMessage}</Typography>

                    </Grid>
                  </Grid>

                ))}
              </Grid>
              <Box className='flex justify-end mb-6'>
                <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('miscellaneous')}>
                  <i className='ri-add-circle-line mr-2 text-base' /> Add More
                </Button>
                {
                  formData.miscellaneous.length > 1 && (
                    <Button
                      type="button" variant="outlined"
                      color="secondary"
                      onClick={() => removeRow('miscellaneous')}
                      disabled={formData.miscellaneous.length === 1}
                      className='mt-4 ml-2'
                    >
                      <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                    </Button>
                  )
                }

              </Box>

            </Grid>

            {/* Total Amount */}
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount (₹)</FormLabel>
              <TextField className='mt-3' label="Total Amount (₹)" type='number' name="total_amount" fullWidth value={formData.total_amount} inputProps={{ readOnly: true }}
                autoComplete='off' onChange={(e) => handleChange(e, 'total_amount', null)} required />
            </Grid>

            {/* Submit Button */}

            <Grid item xs={12} className='flex justify-end align-middle'>
              <Button variant="contained" color="primary" type="submit">Submit </Button>

            </Grid>

          </Grid>
        </Box>
      </Box>
    </Box >
  );
};

export default TravelExpenseForm;
