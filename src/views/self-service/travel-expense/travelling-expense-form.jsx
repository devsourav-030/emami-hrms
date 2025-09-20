'use client';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';

import { FormControl, Select, MenuItem, InputLabel, TextField, Button, Grid, Typography, Box, FormLabel, Divider, Card, CardContent } from '@mui/material';
import axios from 'axios';

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

import { styled } from '@mui/material/styles';

import Checkbox from '@mui/material/Checkbox';


import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

import Loader from '@/components/loder';

import DynamicDatePicker from '@/components/date-picker/datePicker'
import DynamicDateTimePicker from '@/components/date-picker/dateTimePicker'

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

const TravelExpenseForm = ({ journyModes, req }) => {


  const InitData = {
    from_date: '',
    to_date: '',
    total_duration: '',
    travelDetails: [{ from: '', to: '', journeyDate: '', modeClass: '', fare: '', amount: '', journy_mode_id: '', journy_sub_mode_id: '', km_run: '', ta_per_km: '', travellingfile: '' }],
    boardingLodging: [{ from_date_boarding: '', to_date_boarding: '', place: '', duration: '', bording_total: '', boardinglodgingfile: '' }],
    conveyance: [{ source_place: '', destination_place: '', expenses: '', conveyancefile: '' }],
    miscellaneous: [{ miscellaneoustype: '', miscellaneousamount: '', miscellaneousfile: '' }],
    outofpocket: [{ journy_start_on: '', journy_end_on: '', outofpockettime: '', outofpocketamount: '' }],
    adv_amount: '',
    total_amount: '',
    adjusted_amount: '',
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
  const [isAdvanceReq, setIsAdvanceReq] = useState(false);
  const [isOutOfPocket, setIsOutOfPocket] = useState(false);
  const [advReqNo, setAdvReqNo] = React.useState('');
  const [advAmount, setAdvAmount] = React.useState(0);
  const [maxDate, setMaxDate] = React.useState(0);
  const [minDate, setMinDate] = React.useState(0);


  //const [advreqOptions, setAdvreqOptions] = React.useState([]);


  const calculateOopTime = (start, end) => {
    if (!start || !end) return '';

    // incoming format
    const IN_FMT = 'DD-MM-YYYY HH:mm:ss';

    // parse with explicit format
    const startTime = dayjs(start, IN_FMT);
    const endTime = dayjs(end, IN_FMT);

    if (!startTime.isValid() || !endTime.isValid()) return '';

    // get total minutes difference
    const diffMs = endTime.diff(startTime);
    const totalMinutes = Math.floor(diffMs / (1000 * 60));

    // split into hours/minutes
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${hours}h ${minutes}m`;
  };


  const calculateAllotedAmount = (journeyTime) => {
    if (!journeyTime) return 0;
    const grade = token.userGrade;
    const [hours, minutes] = journeyTime.split('h').map((val) => parseInt(val.trim()) || 0);
    const totalMinutes = hours * 60 + minutes;

    const response = axios
      .post('api/hr/travel-policy/out-of-pocket/get-pocket-amount', { grade, hours })

    const mappedData = response.data;

    console.log("Mapped Data:", mappedData);

    if (totalMinutes < 360) {
      return 0; // Below 6 hours
    } else if (totalMinutes >= 360 && totalMinutes < 720) {
      return 200; // 6 to 12 hours
    } else if (totalMinutes >= 720) {
      return 250; // 12 to up to 24 hours
    }

    return 0;
  };

  const handleOutOfPocketChange = (field, value, index) => {
    console.log(`Field changed: ${field}, Value: ${value}, Index: ${index}`);

    setFormData((prev) => {
      const updatedOutOfPocket = [...prev.outofpocket];

      updatedOutOfPocket[index][field] = value;

      if (field === 'journy_start_on' || field === 'journy_end_on') {
        const start = updatedOutOfPocket[index].journy_start_on;
        const end = updatedOutOfPocket[index].journy_end_on;
        const journeyTime = calculateOopTime(start, end);

        updatedOutOfPocket[index].outofpockettime = journeyTime;
        updatedOutOfPocket[index].outofpocketamount = calculateAllotedAmount(journeyTime);
        console.log(`Calculated Journey Time: ${journeyTime}`);
        console.log(`Calculated Alloted Amount: ${updatedOutOfPocket[index].outofpocketamount}`);
      }

      const updatedFormData = { ...prev, outofpocket: updatedOutOfPocket };

      console.log('Updated Form Data:', updatedFormData);

      return updatedFormData;
    });
  };

  const formatDateTime = (date) => {
    if (dayjs(date, 'YYYY-MM-DD HH:mm:ss', true).isValid()) {
      return date; // Already in correct format
    } else if (dayjs(date, 'DD-MM-YYYY HH:mm:ss', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY HH:mm:ss').format('YYYY-MM-DD HH:mm:ss'); // Convert to correct format
    } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
      return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD HH:mm:ss'); // Convert date without time
    } else {
      return null; // Handle invalid dates gracefully
    }
  };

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
    console.log('Token Data:', token);
  }, [])

  const fetchAdvanceAmount = async (userId, advId) => {
    try {

      const response = await axios.post('/api/self-service/travelling-expenses/get-advance-requisition-amount', {
        userId: userId,
        advId: advId
      });

      const amount = response.data[0]?.total_bill_amount || 0;

      setAdvAmount(amount);

      return amount;
    } catch (error) {
      console.error('Error fetching Application:', error);

      return 0;
    } finally {
      setLoading(false);
    }
  };

  // Instead of reading e.target.checked, just flip whatever you have now:
  const handleAdvanceReqChange = (event) => {
    console.log(event.target.checked);
    setIsAdvanceReq(event.target.checked);

    if (event.target.checked == false) {
      setFormData((prev) => ({
        ...prev,
        advreqno: '',
        adv_amount: 0,
        adjusted_amount: prev.total_amount
      }));
    } else {

    }
  };

  const handleOutOfPocketSectionChange = (event) => {
    console.log(event.target.checked);
    setIsOutOfPocket(event.target.checked);

    if (event.target.checked == false) {
      setFormData((prev) => ({
        ...prev,
        outofpocket: [{ journy_start_on: '', journy_end_on: '', outofpockettime: '', outofpocketamount: '' }]
      }));
    }
  };

  const handleReqChange = async (event) => {
    const selectedReqId = event.target.value;
    const userId = username;

    console.log('Selected Requisition ID:', selectedReqId);

    const advAmountFetched = await fetchAdvanceAmount(userId, selectedReqId);

    setFormData((prev) => {
      const updatedData = {
        ...prev,
        advreqno: selectedReqId,
        adv_amount: advAmountFetched,
        adjusted_amount: prev.total_amount - advAmountFetched
      };

      console.log('Updated Form Data:', updatedData);

      return updatedData;
    });
  };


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

  const handleBoardingLodgingChange = (field, value, index) => {
    setFormData((prev) => {
      const updatedBoardingLodging = [...prev.boardingLodging];

      updatedBoardingLodging[index][field] = value;

      if (updatedBoardingLodging[index].from_date_boarding && updatedBoardingLodging[index].to_date_boarding) {
        const boarding_duration = dayjs(updatedBoardingLodging[index].to_date_boarding, "DD/MM/YYYY").diff(
          dayjs(updatedBoardingLodging[index].from_date_boarding, "DD/MM/YYYY"),
          'day'
        ) + 1;

        updatedBoardingLodging[index].duration = boarding_duration;
      } else {
        updatedBoardingLodging[index].duration = '';
      }

      return { ...prev, boardingLodging: updatedBoardingLodging };
    });
  };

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

  // const updateDates = (data) => {
  //   return {
  //     ...data,
  //     from_date: data.from_date ? dayjs(data.from_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
  //     to_date: data.to_date ? dayjs(data.to_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
  //     journy_date: data.journy_date ? dayjs(data.journy_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
  //     travelDetails: data.travelDetails.map(item => ({
  //       ...item,
  //       journeyDate: item.journeyDate ? dayjs(item.journeyDate, "DD-MM-YYYY").format("YYYY-MM-DD") : "",

  //     }),
  //     boardingLodging: data.boardingLodging.map(item => ({
  //       ...item,
  //       from_date_boarding: item.from_date_boarding ? dayjs(item.from_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
  //       to_date_boarding: item.to_date_boarding ? dayjs(item.to_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
  //     })),
  //     outofpocket: data.outofpocket.map(item => ({
  //       ...item,
  //       journy_start_on: item.journy_start_on ? dayjs(item.journy_start_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : "",
  //       journy_end_on: item.journy_end_on ? dayjs(item.journy_end_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : ""
  //     })),
  //   )
  //   };
  // };
  const updateDates = (data) => {
    return {
      ...data,
      from_date: data.from_date ? dayjs(data.from_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      to_date: data.to_date ? dayjs(data.to_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      journy_date: data.journy_date ? dayjs(data.journy_date, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      travelDetails: data.travelDetails.map(item => ({
        ...item,
        journeyDate: item.journeyDate ? dayjs(item.journeyDate, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      })), // Fixed closing parenthesis
      boardingLodging: data.boardingLodging.map(item => ({
        ...item,
        from_date_boarding: item.from_date_boarding ? dayjs(item.from_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
        to_date_boarding: item.to_date_boarding ? dayjs(item.to_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
      })), // Fixed closing parenthesis
      outofpocket: data.outofpocket.map(item => ({
        ...item,
        journy_start_on: item.journy_start_on ? dayjs(item.journy_start_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : "",
        journy_end_on: item.journy_end_on ? dayjs(item.journy_end_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : ""
      })),
    };
  };

  const handleChange = (e, section, index = null) => {
    const { name, value } = e.target;

    if (name === 'to_date') {
      setMaxDate(value);
    }

    if (name === 'from_date') {
      setMinDate(value);
    }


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
    }
    else if (section === 'outofpocket') {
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
        updatedSection.push({ from_date_boarding: '', to_date_boarding: '', place: '', duration: '', bording_total: '', boardinglodgingfile: '' });
      } else if (section === 'conveyance') {
        updatedSection.push({ source_place: '', destination_place: '', expenses: '', conveyancefile: '' });
      } else if (section === 'miscellaneous') {
        updatedSection.push({ miscellaneoustype: '', miscellaneousamount: '', miscellaneousfile: '' });
      }
      else if (section === 'outofpocket') {
        updatedSection.push({ journy_start_on: '', journy_end_on: '', outofpocketamount: '', outofpockettime: '' });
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

    const outOfPocketTotal = formData.outofpocket.reduce(
      (acc, row) => acc + Number(row.outofpocketamount || 0),
      0
    );

    // Compute the new total amount
    const newTotal = travelTotal + boardingTotal + conveyanceTotal + miscTotal + outOfPocketTotal;

    // Only update if the new total is different (converting formData.total_amount to a number)
    if (newTotal !== Number(formData.total_amount)) {
      setFormData((prev) => ({
        ...prev,
        total_amount: newTotal.toString(),
        adjusted_amount: newTotal - prev.adv_amount
      }));
    }
  }, [
    JSON.stringify(formData.travelDetails),
    JSON.stringify(formData.boardingLodging),
    JSON.stringify(formData.conveyance),
    JSON.stringify(formData.miscellaneous),
    JSON.stringify(formData.outofpocket)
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

      //console.log('Updated Form Data:', updatedFormData);

      if (response.data.status === 200) {
        setLoading(false);
        setSuccessMessage(response.data.message);

        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);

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
      <Alert
        severity="error"
        className="bg-gray-50 border-l-4 border-red-500 shadow-md p-4 flex justify-around"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Box>
            <AlertTitle className="font-semibold text-lg text-red-600">
              Conditions for Application of Travel Expenses:
            </AlertTitle>

            <ul className="list-disc list-inside text-gray-700 space-y-1 ml-0">
              <li><span className="font-medium">Travel Policy:</span> Please read the travel policy before fill up the form.</li>
              <li><span className="font-medium">Download the Policy from here: </span> Please read the travel policy before fill up the form.</li>
            </ul>
            <Box>
              {token && token.userTravelPolicy ? (
                <a href={`/documents/${token.userTravelPolicy}`} download={`TravelPolicy.pdf`}>
                  <Button
                    component="label"
                    role={undefined}
                    required
                    tabIndex={-1}
                    endIcon={<i className="ri-question-fill" />}
                    className='pl-0 mb-2'
                  >
                    Get Travel Policy
                  </Button>
                </a>
              ) : (
                <Button
                  component="label"
                  role={undefined}
                  required
                  tabIndex={-1}
                  endIcon={<i className="ri-question-fill" />}
                  className='pl-0 mb-2'
                  disabled
                >
                  Travel Policy Not Available
                </Button>
              )}
            </Box>
          </Box>
        </div>

      </Alert>
      <Box>
        <Typography variant="h5" gutterBottom className="mb-5 mt-5 font-bold text-primary text-xl">
          Travelling Expenses Bill
        </Typography>
        <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>
        <div style={{ color: 'green', textAlign: 'center' }}>{successMessage}</div>
        <Box component="form" onSubmit={handleSubmit} className='border md:px-10 px-4 py-6  rounded-md bg-white'>
          <SectionHeader>Employee Details</SectionHeader>
          <Grid container spacing={5}>
            <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
              <Divider component="div" />
            </Grid>



            {/* Employee Details */}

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
                  maxDays={0}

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
                  maxDays={0}
                  minDays={7}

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

                          //maxDays={0}
                          maxDate={maxDate}
                          minDate={minDate}
                          name='journeyDate'
                          label="Journey Date"
                          onChange={(e) => handleChange(e, 'travelDetails', index)}
                          required
                        />
                      </Box>
                    </Grid>

                    <Grid item md={6} sm={12} xs={12} className='mb-2' sx={{ display: 'none' }}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode & Class</FormLabel>
                      <TextField className='mt-3' label="Mode & Class" name="modeClass" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.modeClass} />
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
                          autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} InputLabelProps={{ shrink: true }} />
                      </Grid>
                    ) : (

                      <Grid item md={6} sm={12} xs={12} className='mb-2'>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Fare</FormLabel>
                        {/* <TextField className='mt-3' label="Fare (₹)" type='number' name="fare" fullWidth
                          autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.fare} /> */}
                        <TextField
                          className="mt-3"
                          label="Fare (₹)"
                          type="text"
                          name="fare"
                          fullWidth
                          autoComplete="off"
                          value={travel.fare}
                          onChange={(e) => {
                            const raw = e.target.value;


                            // Allow only digits and an optional single decimal point:
                            if (/^\d*\.?\d*$/.test(raw)) {
                              // Convert to a number (or empty string if user clears the field)
                              const asNumber = raw === '' ? '' : Number(raw);

                              handleChange(
                                { target: { name: 'fare', value: asNumber } },
                                'travelDetails',
                                index
                              );
                            }

                            // else: ignore any keypress that would introduce letters or extra decimals
                          }}

                          required
                        />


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
                        inputProps={{ readOnly: true }}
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
                        className='mt-3'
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
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From Date</FormLabel>
                      <Box className='mt-3'>
                        <DynamicDatePicker

                          //maxDays={0}
                          minDate={minDate}
                          maxDate={maxDate}
                          name='from_date_boarding'
                          label="From Date"
                          onChange={(e) => handleBoardingLodgingChange("from_date_boarding", e.target.value, index)}
                          required
                        />
                      </Box>
                    </Grid>

                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To Date</FormLabel>

                      <Box className='mt-3'>
                        <DynamicDatePicker

                          //maxDays={0}
                          minDate={minDate}
                          maxDate={maxDate}

                          //minDays={7}
                          name='to_date_boarding'
                          label="To Date"
                          onChange={(e) => handleBoardingLodgingChange("to_date_boarding", e.target.value, index)}
                          required
                        />
                      </Box>
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place</FormLabel>
                      <TextField className='mt-3' label="Place" name="place" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration of Stay</FormLabel>
                      <TextField className='mt-3' label="Duration of Stay" name="duration" fullWidth
                        autoComplete='off' value={boarding.duration || "Days"}
                        inputProps={{ readOnly: true }} required />
                    </Grid>
                    <Grid item md={6} sm={6} xs={12}>
                      <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total (₹)</FormLabel>
                      {/* <TextField className='mt-3' label="Total (₹)" type='number' name="bording_total" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} value={boarding.bording_total} required /> */}
                      <TextField
                        className="mt-3"
                        label="Total (₹)"
                        type="text"                // switch to text so we can fully control input
                        name="bording_total"
                        fullWidth
                        autoComplete="off"
                        required
                        value={boarding.bording_total}
                        onChange={(e) => {
                          const raw = e.target.value;


                          // allow only digits and one optional decimal point
                          if (/^\d*\.?\d*$/.test(raw)) {
                            // convert to Number, or '' if user clears the field
                            const asNumber = raw === '' ? '' : Number(raw);

                            handleChange(
                              { target: { name: 'bording_total', value: asNumber } },
                              'boardingLodging',
                              index
                            );
                          }

                          // invalid keystrokes (letters, extra dots) are ignored
                        }}

                      />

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
                        className='mt-3'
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
              <SectionHeader>Local Conveyance</SectionHeader>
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
                      {/* <TextField className='mt-3' label="Expenses (₹)" type='number' name="expenses" fullWidth
                        autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required /> */}
                      <TextField
                        className="mt-3"
                        label="Expenses (₹)"
                        type="text"                // use text so we can filter invalid keystrokes
                        name="expenses"
                        fullWidth
                        autoComplete="off"
                        required
                        value={formData.conveyance[index].expenses}
                        onChange={(e) => {
                          const raw = e.target.value;


                          // allow only digits and one optional decimal point
                          if (/^\d*\.?\d*$/.test(raw)) {
                            // convert to Number, or '' if field is cleared
                            const asNumber = raw === '' ? '' : Number(raw);

                            handleChange(
                              { target: { name: 'expenses', value: asNumber } },
                              'conveyance',
                              index
                            );
                          }

                          // any letters or extra dots are simply ignored
                        }}
                      />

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
                        className='mt-3'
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
              <Grid item md={12} sm={12} xs={12}>
                <SectionHeader>Miscellaneous</SectionHeader>
                {formData.miscellaneous.map((misc, index) => (
                  <Grid container spacing={5}>
                    <Grid container key={index} spacing={5} className='mt-2 px-3'>
                      <React.Fragment key={index}>
                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                          <Divider component="div" />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Miscellaneous Purpose</FormLabel>
                          <TextField className='mt-3' label="Miscellaneous Type" name="miscellaneoustype" fullWidth
                            autoComplete='off' onChange={(e) => handleChange(e, 'miscellaneous', index)} required />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Miscellaneous Amount</FormLabel>
                          {/* <TextField className='mt-3' label={`Miscellaneous Amount`} fullWidth
                            autoComplete='off' type='number' name="miscellaneousamount" onChange={(e) => handleChange(e, 'miscellaneous', index)} required /> */}
                          <TextField
                            className="mt-3"
                            label="Miscellaneous Amount (₹)"
                            type="text"                // use text so we can filter invalid keystrokes
                            name="miscellaneousamount"
                            fullWidth
                            autoComplete="off"
                            required
                            value={formData.miscellaneous[index].miscellaneousamount}
                            onChange={(e) => {
                              const raw = e.target.value;


                              // allow only digits and one optional decimal point
                              if (/^\d*\.?\d*$/.test(raw)) {
                                // convert to Number, or '' if field is cleared
                                const asNumber = raw === '' ? '' : Number(raw);

                                handleChange(
                                  { target: { name: 'miscellaneousamount', value: asNumber } },
                                  'miscellaneous',
                                  index
                                );
                              }

                              // invalid input is ignored
                            }}

                          />

                          <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{misc.miscellaneousamountvalid}</Typography>
                        </Grid>
                        <Grid item xs={12}>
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
                            className='mt-3'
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
                      </React.Fragment>
                    </Grid>
                  </Grid>
                ))}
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
            </Grid>

            {/* Out Of Pocket */}
            <Grid item xs={12}>
              <Checkbox
                checked={isOutOfPocket}
                onChange={handleOutOfPocketSectionChange}
                inputProps={{ 'aria-label': 'controlled' }}
                className='mt-0 mb-2'
              /><span className='text-gray-800 font-semibold text-lg pt-2'>Out of Pocket</span>

              {isOutOfPocket == true &&
                <Box className='px-6 py-2 bg-slate-50 rounded-md'>
                  <SectionHeader>Out of Pocket</SectionHeader>
                  <Grid container spacing={5}>
                    {formData.outofpocket.map((oop, index) => (
                      <React.Fragment key={index}>
                        <Grid item md={12} sm={12} xs={12} className='mt-2 mb-1'>
                          <Divider component="div" />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>
                          <Box className='mt-3'>
                            <DynamicDateTimePicker

                              // defaultValue="2023-12-19"
                              maxDays={0}
                              minDateTime={minDate}

                              //minDays={7}
                              name='journy_start_on'
                              label="Journey Start Time"
                              value={formData.journy_start_on}
                              defaultValue={formData.journy_start_on}
                              onChange={(e) => handleOutOfPocketChange("journy_start_on", e.target.value, index)}
                              required

                            />
                          </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey End Time</FormLabel>
                          <Box className='mt-3'>
                            <DynamicDateTimePicker
                              maxDays={0}
                              minDateTime={minDate}

                              //minDays={7}
                              // defaultValue="2023-12-19"
                              name='journy_end_on'
                              label="Journey End Time"
                              value={formData.journy_end_on}
                              defaultValue={formData.journy_end_on}
                              onChange={(e) => handleOutOfPocketChange("journy_end_on", e.target.value, index)}
                              required
                            />
                          </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Time</FormLabel>
                          <TextField
                            className='mt-3'
                            label="Journey Time"
                            type='text'
                            name="oop_time"
                            fullWidth
                            autoComplete='off'
                            value={calculateOopTime(oop.journy_start_on, oop.journy_end_on)}
                            inputProps={{ readOnly: true }}
                            required
                          />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                          <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Allotted Amount</FormLabel>
                          <TextField
                            className='mt-3'
                            label="Total Amount"
                            type='number'
                            name="outofpocketamount"
                            fullWidth
                            autoComplete='off'
                            onChange={(e) => handleChange(e, 'outofpocket', index)}
                            value={oop.outofpocketamount}
                            required
                            disabled={!(token.userHrHead === token.username || token.userDepartmentHead === token.username)}
                          />
                        </Grid>
                      </React.Fragment>
                    ))}
                  </Grid>
                  <Box className='flex justify-end mb-6'>
                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('outofpocket')}>
                      <i className='ri-add-circle-line mr-2 text-base' /> Add More
                    </Button>
                    {formData.outofpocket.length > 1 && (
                      <Button
                        type="button"
                        variant="outlined"
                        color="secondary"
                        onClick={() => removeRow('outofpocket')}
                        disabled={formData.outofpocket.length === 1}
                        className='mt-4 ml-2'
                      >
                        <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                      </Button>
                    )}
                  </Box>
                </Box>
              }
            </Grid>
            <Grid item xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount (₹)</FormLabel>
              {/* <TextField className='mt-3' label="Total Amount (₹)" type='number' name="total_amount" fullWidth value={formData.total_amount} inputProps={{ readOnly: true }}
                autoComplete='off' onChange={(e) => handleChange(e, 'total_amount', null)} required /> */}
              <TextField
                className='mt-3'
                label="Total Amount (₹)"
                type='number'
                name="total_amount"
                fullWidth
                value={formData.total_amount}
                inputProps={{ readOnly: true }}
                onChange={(e) => {
                  const value = parseFloat(e.target.value || 0);

                  setFormData(prev => ({
                    ...prev,
                    total_amount: value,
                    adjusted_amount: isAdvanceReq ? value - prev.advamount : value
                  }));
                }}
                autoComplete='off'
                required
                disabled
              />
            </Grid>
            <Grid item md={12} sm={12} xs={12}>
              <Checkbox
                checked={isAdvanceReq}
                onChange={handleAdvanceReqChange}
                inputProps={{ 'aria-label': 'controlled' }}
              /><span className='text-gray-800 font-semibold text-lg pt-5'>Advance Taken</span>
            </Grid>
            {isAdvanceReq == true &&
              <>
                <Grid item md={6} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Advance Requisition No.</FormLabel>
                  <FormControl fullWidth className='mt-3'>
                    <InputLabel id="demo-simple-select-label">Requisition No.</InputLabel>
                    <Select
                      value={formData.advreqno}
                      label="Requisition No."
                      name="advreqno"
                      onChange={handleReqChange}
                      fullWidth
                    >
                      {req.map(req => (
                        <MenuItem key={req.id} value={req.id}>
                          {req.label} - ( ₹{req.advamount} / Date-{req.advdate} )
                        </MenuItem>
                      ))}
                    </Select>

                  </FormControl>
                </Grid>
                <Grid item md={6} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Advance Amount</FormLabel>
                  <TextField className='mt-3' label="Advance Amount (₹)" type='number' name="adv_amount" fullWidth value={formData.adv_amount} inputProps={{ readOnly: true }} disabled
                    autoComplete='off' required />

                </Grid>
                <Grid item md={12} sm={12} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Adjusted Amount</FormLabel>
                  <TextField className='mt-3' label="Adjusted Amount (₹)" type='number' name="adjusted_amount" fullWidth value={formData.adjusted_amount} inputProps={{ readOnly: true }} disabled
                    autoComplete='off' onChange={(e) => handleChange(e, 'adjusted_amount', null)} required />
                </Grid>
              </>
            }

            {/* Submit Button */}

            <Grid item xs={12} className='flex justify-end align-middle'>
              <Button variant="contained" color="primary" type="submit">Submit</Button>

            </Grid>

          </Grid>
        </Box>
      </Box>
    </Box >
  );
};

export default TravelExpenseForm;
