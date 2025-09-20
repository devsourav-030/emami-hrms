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

import Loader from '@/components/loder';
import StepperComponent from '@/components/stepper/newStepper'
import PermissionTab from '@/components/tab/permissionTab';
import Approval from '@/components/approvalPermissions/approval';

import DynamicDatePicker from '@/components/date-picker/datePicker'
import Checkbox from '@mui/material/Checkbox';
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

const TravelExpenseForm = ({ applicationDeteils,
    travelDetailsData,
    travelDetailsFilesData,
    boardingLodgingData,
    boardingLodgingFilesData,
    conveyanceData,
    conveyanceFilesData,
    miscellaneousData,
    miscellaneousFilesData,
    approvalHistory, journyModes, subModeDataOprtions, outOfPocketData, approval_id }) => {

    let currentUserApprovalHistory = [];

    if (approval_id > 0) {
        currentUserApprovalHistory = approvalHistory.filter(item => item.aid === approval_id);
    }

    const router = useRouter()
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
    const [subModeOprtions, setsubModeOprtions] = useState(subModeDataOprtions);
    const filePath = `/upload/travellingExpensesFiles/`
    const [isAdvanceReq, setIsAdvanceReq] = useState(false);
    const [isoutOfPocket, setIsoutOfPocket] = useState(false);
    const [maxDate, setMaxDate] = React.useState(0);
    const [minDate, setMinDate] = React.useState(0);
    const [advReq, setAdvReq] = useState([]);
    const [advReqId, setAdvReqId] = useState("");
    const [permission, setPermission] = useState('')
    const [errors, setErrors] = useState({})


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

        const [hours, minutes] = journeyTime.split('h').map((val) => parseInt(val.trim()) || 0);
        const totalMinutes = hours * 60 + minutes;

        if (totalMinutes < 360) {
            return 0; // Below 6 hours
        } else if (totalMinutes >= 360 && totalMinutes < 720) {
            return 200; // 6 to 12 hours
        } else if (totalMinutes >= 720 && totalMinutes <= 1440) {
            return 250; // 12 to 24 hours
        }

        return 0;
    };

    const handleoutOfPocketChange = (field, value, index) => {


        setFormData((prev) => {
            const updatedoutOfPocket = [...prev.outOfPocket];
            updatedoutOfPocket[index][field] = value;

            if (field === 'journy_start_on' || field === 'journy_end_on') {
                const start = updatedoutOfPocket[index].journy_start_on;
                const end = updatedoutOfPocket[index].journy_end_on;
                const journeyTime = calculateOopTime(start, end);
                updatedoutOfPocket[index].outOfPockettime = journeyTime;
                updatedoutOfPocket[index].outOfPocketamount = calculateAllotedAmount(journeyTime);

            }

            const updatedFormData = { ...prev, outOfPocket: updatedoutOfPocket };

            return updatedFormData;
        });
    };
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
    const handleoutOfPocketSectionChange = (event) => {

        setIsoutOfPocket(event.target.checked);
        if (event.target.checked == false) {
            setFormData((prev) => ({
                ...prev,
                outOfPocket: [{ journy_start_on: '', journy_end_on: '', outOfPockettime: '', outOfPocketamount: '' }]
            }));
        }
    };

    const handleReqChange = async (event) => {
        const selectedReqId = event.target.value;
        const userId = username;



        const advAmountFetched = await fetchAdvanceAmount(userId, selectedReqId);

        setFormData((prev) => {
            const updatedData = {
                ...prev,
                advreqno: selectedReqId,
                adv_amount: advAmountFetched,
                adjusted_amount: prev.total_amount - advAmountFetched
            };


            return updatedData;
        });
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

    const fetchAdvanceReqNo = async () => {
        try {

            const response = await axios.post('/api/self-service/travelling-expenses/get-advance-requisition', { userId: userId });
            const mappedData = Array.isArray(response.data)
                ? response.data.map(item => ({
                    id: item.advid,
                    label: item.request_id,
                    advamount: item.total_bill_amount,
                    advdate: dayjs(item.created_time).format('DD-MM-YYYY'),
                }))
                : []

            setAdvReq(mappedData);
            //console.log('mappedData', advReq);

        } catch (error) {
            console.error('Error fetching Application:', error);
        } finally {
            setLoading(false)
        }
    }
    const getAdvanceReqNo = async () => {
        try {

            const response = await axios.post('/api/self-service/travelling-expenses/get-advance-requisition-request-id', { advId: applicationDeteils[0].advid });
            const mappedData = response.data;
            setAdvReqId(mappedData[0].request_id);
            //console.log(advReqId);

        } catch (error) {
            console.error('Error fetching Application:', error);
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
        setuserEmployeeCode(token.username);
        setuserJobTitle(token.userJobTitle);
        setuserReportingSAPEmpId(token.userReportingSAPEmpId)
        setusername(token.username)
        setuserHrHead(token.userHrHead)
        getAdvanceReqNo();
        fetchAdvanceReqNo();

    }, [])

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })

    }

    const handlePermissionChange = event => {
        const SelectedPermission = event.target.value

        setPermission(SelectedPermission)
        setFormData({ ...formData, permission: SelectedPermission })
    }

    const InitData = {
        from_date: dayjs(applicationDeteils[0].from_date).format("DD-MM-YYYY"),
        to_date: dayjs(applicationDeteils[0].to_date).format("DD-MM-YYYY"),
        total_duration: applicationDeteils[0].total_duration,

        travelDetails: travelDetailsData.map(TravellItem => {
            const filesForTrav = travelDetailsFilesData.find(
                fileGroup => fileGroup.travell_detaiils_id === TravellItem.travell_detaiils_id
            );

            return {
                from: TravellItem.from_place,
                to: TravellItem.to_place,
                journey_date: dayjs(TravellItem.journey_date).format("DD-MM-YYYY"),
                modeClass: TravellItem.mode_class,
                fare: TravellItem.fare,
                amount: TravellItem.amount,
                journy_mode_id: TravellItem.journy_mode_id,
                journy_sub_mode_id: TravellItem.journy_sub_mode_id,
                km_run: TravellItem.km_run,
                ta_per_km: TravellItem.ta_per_km,
                travellingfile: '',  // For new uploads
                travellingOLDfile: filesForTrav ? filesForTrav.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        boardingLodging: boardingLodgingData.map(boardItem => {
            const filesForBoard = boardingLodgingFilesData.find(
                fileGroup => fileGroup.boarding_id === boardItem.boarding_id
            );

            return {
                from_date_boarding: dayjs(boardItem.from_date).format("DD-MM-YYYY"),
                to_date_boarding: dayjs(boardItem.to_date).format("DD-MM-YYYY"),
                place: boardItem.place,
                duration: boardItem.duration,
                bording_total: boardItem.bording_total,
                boardinglodgingfile: '',  // For new uploads
                boardinglodgingOLDfile: filesForBoard ? filesForBoard.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        conveyance: conveyanceData.map(convItem => {
            const filesForConv = conveyanceFilesData.find(
                fileGroup => fileGroup.conveyance_id === convItem.conveyance_id
            );

            return {
                source_place: convItem.source_place,
                destination_place: convItem.destination_place,
                expenses: convItem.expenses,
                conveyancefile: '',  // For new uploads
                conveyanceOLDfile: filesForConv ? filesForConv.files.map(file => file.file_name) : []  // Existing files
            };
        }),

        miscellaneous: miscellaneousData.map(miscItem => {
            const filesForMisc = miscellaneousFilesData.find(
                fileGroup => fileGroup.miscellaneous_id === miscItem.miscellaneous_id
            );

            return {
                miscellaneoustype: miscItem.misc_for,
                miscellaneousamount: miscItem.mesc_amount,
                miscellaneousfile: '',  // For new uploads
                miscellaneousOLDfile: filesForMisc ? filesForMisc.files.map(file => file.file_name) : []  // Existing files
            };
        }),
        outOfPocket: outOfPocketData.map(oopItem => {

            return {
                journy_start_on: dayjs(oopItem.journey_start_time).format("DD-MM-YYYY HH:mm:ss"),
                journy_end_on: dayjs(oopItem.journey_end_time).format("DD-MM-YYYY HH:mm:ss"),  // For new uploads
                outOfPockettime: oopItem.duration,
                outOfPocketamount: oopItem.alloted_amount
            };
        }),

        total_amount: applicationDeteils[0].total_amount,
        travell_exp_id: applicationDeteils[0].travell_exp_id,
        employee_id: applicationDeteils[0].employee_id,
        userBusinessUnitId: token.userBusinessUnitId,
        user_objection_comment: applicationDeteils[0].user_objection_comment,
        module_id: 19,
        adjusted_amount: applicationDeteils[0].adjested_amount,
        advid: applicationDeteils[0].advid,
        permission: '',
        reason: ' ',
        approval_id: approval_id,
        approval_leavel: currentUserApprovalHistory[0].approval_leavel,
        business_unit_id: currentUserApprovalHistory[0].business_unit_id,
        module_id: currentUserApprovalHistory[0].mid,
        user_objection_comment: applicationDeteils[0].user_objection_comment,


    };

    const travellDetailsCount = InitData.travelDetails.length;
    const boardingLodgingCount = InitData.boardingLodging.length;
    const conveyanceCount = InitData.conveyance.length;
    const miscellaneousCount = InitData.miscellaneous.length;
    const outOfPocketCount = InitData.outOfPocket.length;

    const [formData, setFormData] = useState(InitData);

    useEffect(() => {
        if (formData.advid !== null) {
            setIsAdvanceReq(true);
        }

        if (outOfPocketCount > 0) {
            setIsoutOfPocket(true);

        }
    }, [formData.advid, formData.outOfPocket]);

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
        const outOfPocketTotal = formData.outOfPocket.reduce(
            (acc, row) => acc + Number(row.outOfPocketamount || 0),
            0
        );

        // Compute the new total amount
        const newTotal = travelTotal + boardingTotal + conveyanceTotal + miscTotal + outOfPocketTotal;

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


    const getDateDifference = (startDate, endDate) => {
        const start = dayjs(startDate, ['YYYY-MM-DD', 'DD-MM-YYYY']);
        const end = dayjs(endDate, ['YYYY-MM-DD', 'DD-MM-YYYY']);

        if (start.isValid() && end.isValid()) {
            const diff = end.diff(start, 'day') + 1;  // Adding 1 to include both start and end date


            return diff;
        } else {
            return 'Invalid date format. Please use "YYYY-MM-DD" or "DD-MM-YYYY".';
        }
    };

    useEffect(() => {
        if (formData.from_date && formData.to_date) {
            let X = getDateDifference(formData.from_date, formData.to_date)

            handleFormChange('total_duration', X);


        } else {

        }
    }, [formData.from_date, formData.to_date]);

    const formatDate = (date) => {
        if (dayjs(date, 'YYYY-MM-DD', true).isValid()) {
            return date; // Already in correct format
        } else if (dayjs(date, 'DD-MM-YYYY', true).isValid()) {
            return dayjs(date, 'DD-MM-YYYY').format('YYYY-MM-DD'); // Convert to correct format
        } else {
            return null; // Handle invalid dates gracefully
        }
    };

    const updateDates = (data) => {
        return {
            ...data,
            from_date: data.from_date ? formatDate(data.from_date) : "",
            to_date: data.to_date ? formatDate(data.to_date) : "",
            journy_date: data.journy_date ? formatDate(data.journy_date) : "",
            travelDetails: data.travelDetails.map(item => ({
                ...item,
                journey_date: item.journey_date ? formatDate(item.journey_date) : ""
            })),
            boardingLodging: data.boardingLodging.map(item => ({
                ...item,
                from_date_boarding: item.from_date_boarding ? dayjs(item.from_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
                to_date_boarding: item.to_date_boarding ? dayjs(item.to_date_boarding, "DD-MM-YYYY").format("YYYY-MM-DD") : "",
            })), // Fixed closing parenthesis
            outOfPocket: data.outOfPocket.map(item => ({
                ...item,
                journy_start_on: item.journy_start_on ? dayjs(item.journy_start_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : "",
                journy_end_on: item.journy_end_on ? dayjs(item.journy_end_on, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss") : ""
            })),
        }
    }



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
                updatedSection.push({ from: '', to: '', journey_date: '', modeClass: '', fare: '', amount: '', journy_mode_id: '', journy_sub_mode_id: '', km_run: '', ta_per_km: '', travellingfile: '' });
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
    const validateForm = () => {
        const newErrors = {}

        // Validate common fields
        if (!formData.permission) {
            newErrors.permission = 'Permission is required.'
        }
        if (formData.permission === 2 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is Approved.'
        }
        if (formData.permission === 3 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is rejected.'
        }

        if (formData.permission === 5 && !formData.reason.trim()) {
            // Rejected
            newErrors.reason = 'Comment is required when permission is review.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        const updatedFormData = updateDates(formData);

        try {
            setLoading(true);
            setSuccessMessage('');
            setErrorMessage('');
            
            const response = await axios.post("/api/self-service/travelling-expenses/approval/approve-reject", updatedFormData);

            if (response.data.status === 200) {
                setLoading(false);
                setSuccessMessage(response.data.message);

                window.location.reload();
            } else if (response.data.status === 400) {
                setLoading(false);
                setErrorMessage(response.data.message);
                window.location.reload();
            } else {
                setLoading(false);
                setErrorMessage(response.data.message);
            }
        } catch (error) {
            setLoading(false);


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
            <Box sx={{ width: '100%' }} className='my-5 '>
                <Typography className='capitalize font-semibold text-xl text-primary ms-5 mb-6'>
                    Travelling Expenses - Approval Status
                </Typography>
                <Box className='mt-6'>
                    <StepperComponent approvalHistory={approvalHistory} applicationDeteils={applicationDeteils} />
                </Box>
            </Box>
            <Divider variant='middle' className='my-8' />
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
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Name of Employee" name="name" value={usefullname} fullWidth
                                autoComplete='off' inputProps={{ readOnly: true }} required />
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Designation" name="designation" value={userJobTitle} fullWidth
                                autoComplete='off' inputProps={{ readOnly: true }} required />
                        </Grid>

                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>From Date</FormLabel>
                            <Box className='mt-3'>
                                <DynamicDatePicker

                                    // defaultValue="2023-12-19"
                                    name='from_date'
                                    label="From Date"
                                    value={formData.from_date}
                                    defaultValue={formData.from_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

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
                                    value={formData.to_date}
                                    defaultValue={formData.to_date}
                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                />
                            </Box>
                        </Grid>
                        <Grid item md={6} sm={6} xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration (Days)</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Duration (Days)" fullWidth
                                autoComplete='off'
                                value={formData.total_duration}
                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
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
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="From" name="from" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.from}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>To</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="To" name="to" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.to}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Date </FormLabel>
                                            <Box className='mt-3'>
                                                <DynamicDatePicker
                                                    name='journey_date'
                                                    label="Journey Date"
                                                    onChange={(e) => handleChange(e, 'travelDetails', index)}
                                                    required

                                                    value={travel.journey_date}
                                                    defaultValue={travel.journey_date}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}

                                                />

                                            </Box>
                                        </Grid>
                                        <Grid item md={6} sm={12} xs={12} className='mb-2' sx={{ display: 'none' }}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode & Class</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Mode & Class" name="modeClass" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.modeClass}
                                                inputProps={{ readOnly: true }} />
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
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                                    autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} value={travel.km_run}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            </Grid>
                                        ) : (

                                            <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Fare</FormLabel>
                                                <TextField className='mt-3' label="Fare (₹)" type='number' name="fare" fullWidth
                                                    autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.fare}
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                                <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{travel.farevalid}</Typography>
                                            </Grid>
                                        )}




                                        <Grid item md={6} sm={12} xs={12} className='mb-2'>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Total Amount (₹)" type='number' name="amount" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'travelDetails', index)} required value={travel.amount}
                                                inputProps={{ readOnly: true }} />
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
                                        {travelDetailsFilesData[index] && travelDetailsFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {travelDetailsFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>
                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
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
                                        )}
                                    </React.Fragment>

                                ))}

                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('travelDetails')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More </Button>
                                    {
                                        formData.travelDetails.length > travellDetailsCount ? <Button
                                            type="button"
                                            variant="outlined"
                                            color="secondary"
                                            onClick={() => removeRow('travelDetails')}
                                            className='mt-4 ml-2'
                                        > <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry  </Button> : ""

                                    }

                                </Box>
                            )}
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
                                                    value={boarding.from_date_boarding}
                                                    defaultValue={boarding.from_date_boarding}
                                                    onChange={(e) => handleBoardingLodgingChange("from_date_boarding", e.target.value, index)}
                                                    required
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                                    value={boarding.to_date_boarding}
                                                    defaultValue={boarding.to_date_boarding}
                                                    onChange={(e) => handleBoardingLodgingChange("to_date_boarding", e.target.value, index)}
                                                    required
                                                    inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                                />
                                            </Box>
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Place</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Place" name="place" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.place}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Duration of Stay</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Duration of Stay" name="duration" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.duration}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total (₹)</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Total (₹)" type='number' name="bording_total" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'boardingLodging', index)} required value={boarding.bording_total}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{boarding.bording_totalvalid}</Typography>
                                        </Grid>

                                        {boardingLodgingFilesData[index] && boardingLodgingFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {boardingLodgingFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>
                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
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
                                        )}
                                    </React.Fragment>
                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('boardingLodging')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {formData.boardingLodging.length > boardingLodgingCount && (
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
                            )}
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
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Source" name="source_place" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required value={conv.source_place}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Destination </FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Destination" name="destination_place" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required value={conv.destination_place}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                        </Grid>
                                        <Grid item md={6} sm={6} xs={12}>
                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Expenses (₹)</FormLabel>
                                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="Expenses (₹)" type='number' name="expenses" fullWidth
                                                autoComplete='off' onChange={(e) => handleChange(e, 'conveyance', index)} required value={conv.expenses}
                                                inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }} />
                                            <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>{conv.expensesvalid}</Typography>
                                        </Grid>
                                        {conveyanceFilesData[index] && conveyanceFilesData[index].files.length > 0 && (
                                            <>
                                                <Grid item xs={12}>
                                                    <Typography color="primary" sx={{ textAlign: "left", marginTop: 3, fontWeight: 600, marginBottom: 3 }}>
                                                        Previously Uploaded Files
                                                    </Typography>


                                                    <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                                                        {conveyanceFilesData[index].files.map((file, index) => (
                                                            <li key={index} style={{ marginBottom: "8px" }}> {/* Add spacing between buttons */}
                                                                <a href={`${filePath}${file.file_name}`} download>
                                                                    <Button
                                                                        component="label"
                                                                        role={undefined}
                                                                        variant="contained"
                                                                        required
                                                                        tabIndex={-1}
                                                                        startIcon={<i className="ri-file-download-line" />}
                                                                    >
                                                                        {file.file_name} {/* Show file name on button */}
                                                                    </Button>
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Grid>
                                                <Divider variant='middle' className='my-8' />
                                            </>

                                        )}
                                        {applicationDeteils[0]?.status == "5" && (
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
                                        )}
                                    </React.Fragment>
                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('conveyance')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {
                                        formData.conveyance.length > conveyanceCount && (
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
                            )}
                        </Grid>

                        {/* Miscellaneous */}
                        <Grid item xs={12}>
                            <SectionHeader>Miscellaneous</SectionHeader>
                            
                            <Grid container spacing={5}>
                                {formData.miscellaneous.map((misc, index) => (
                                   
                                        <Grid container key={index} spacing={5} className='mt-2 px-3'>
                                            <React.Fragment key={index}>
                                                <Grid item md={12} sm={12} xs={12} className='mt-2 mb-3'>
                                                    <Divider component="div" />
                                                </Grid>
                                                <Grid item md={6} sm={6} xs={12}>
                                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Miscellaneous Purpose</FormLabel>
                                                    <TextField className='mt-3' label="Miscellaneous Type" name="miscellaneoustype" fullWidth miscellaneoustype
                                                        autoComplete='off'
                                                        value={formData.miscellaneous[index].miscellaneoustype}
                                                        inputProps={{ readOnly: true }}
                                                        onChange={(e) => handleChange(e, 'miscellaneous', index)} required />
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
                           
                                ))}
                            </Grid>
                            {applicationDeteils[0]?.status == "5" && (
                                <Box className='flex justify-end mb-6'>
                                    <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('miscellaneous')}>
                                        <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                    </Button>
                                    {
                                        formData.miscellaneous.length > miscellaneousCount && (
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
                            )}

                        </Grid>
                        {/* Out Of pocket */}
                        <Grid item xs={12}>
                            <Checkbox
                                checked={isoutOfPocket}
                                onChange={handleoutOfPocketSectionChange}
                                inputProps={{ 'aria-label': 'controlled', disabled: applicationDeteils[0]?.status != 5 }}
                                className='mt-0 mb-2'

                            />
                            <span className='text-gray-800 font-semibold text-lg pt-2'>Out of Pocket</span>

                            {isoutOfPocket == true &&
                                <Box className='px-6 py-2 bg-slate-50 rounded-md'>
                                    <SectionHeader>Out of Pocket</SectionHeader>
                                    <Grid container spacing={5}>
                                        {formData.outOfPocket.map((outOfPocket, index) => (
                                            <React.Fragment key={index}>
                                                <Grid item md={12} sm={12} xs={12} className='mt-2 mb-1'>
                                                    <Divider component="div" />
                                                </Grid>
                                                <Grid item md={6} sm={6} xs={12}>
                                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey Start Time</FormLabel>

                                                    <Box className='mt-3'>
                                                        <DynamicDateTimePicker
                                                            name='journy_start_on'
                                                            label="Journey Start Time"
                                                            value={outOfPocket.journy_start_on}
                                                            defaultValue={outOfPocket.journy_start_on}
                                                            onChange={(e) => handleoutOfPocketChange("journy_start_on", e.target.value, index)}
                                                            required
                                                            inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
                                                        />
                                                    </Box>
                                                </Grid>
                                                <Grid item md={6} sm={6} xs={12}>
                                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Journey End Time</FormLabel>
                                                    <Box className='mt-3'>
                                                        <DynamicDateTimePicker
                                                            name='journy_end_on'
                                                            label="Journey End Time"
                                                            value={outOfPocket.journy_end_on}
                                                            defaultValue={outOfPocket.journy_end_on}
                                                            onChange={(e) => handleoutOfPocketChange("journy_end_on", e.target.value, index)}
                                                            required
                                                            inputProps={{ readOnly: applicationDeteils[0]?.status != 5 }}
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
                                                        value={outOfPocket.outOfPockettime}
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
                                                        name="alloted_amount"
                                                        fullWidth
                                                        autoComplete='off'
                                                        value={outOfPocket.outOfPocketamount}
                                                        inputProps={{ readOnly: true }}
                                                        required
                                                    />
                                                </Grid>
                                            </React.Fragment>
                                        ))}
                                    </Grid>

                                    {applicationDeteils[0]?.status == "5" && (
                                        <>
                                            <Button type="button" variant="outlined" color="primary" className='mt-4' onClick={() => addRow('outOfPocket')}>
                                                <i className='ri-add-circle-line mr-2 text-base' /> Add More
                                            </Button>
                                            {formData.outOfPocket.length > 1 && (
                                                <Button
                                                    type="button"
                                                    variant="outlined"
                                                    color="secondary"
                                                    onClick={() => removeRow('outOfPocket')}
                                                    className='mt-4 ml-2'
                                                >
                                                    <i className='ri-delete-bin-6-line mr-2 text-base' /> Delete Entry
                                                </Button>

                                            )}
                                        </>
                                    )}
                                </Box>

                            }
                        </Grid>
                        {/* Total Amount */}
                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Total Amount (₹)</FormLabel>
                            <TextField InputLabelProps={{ shrink: true }} className='mt-3' label="" type='number' name="total_amount" fullWidth
                                autoComplete='off' onChange={(e) => handleChange(e, 'total_amount', null)} required
                                value={formData.total_amount}
                                inputProps={{ readOnly: true }} />
                        </Grid>
                        <Grid item md={12} sm={12} xs={12}>
                            <Checkbox
                                checked={isAdvanceReq}
                                onChange={handleAdvanceReqChange}
                                inputProps={{ 'aria-label': 'controlled', disabled: applicationDeteils[0]?.status != 5 }}
                            /><span className='text-gray-800 font-semibold text-lg pt-5'>Advance Taken</span>
                        </Grid>
                        {isAdvanceReq == true &&
                            <>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Advance Requisition No.</FormLabel>
                                    {/* <FormControl fullWidth className='mt-3'>
                    <InputLabel id="demo-simple-select-label">Requisition No.</InputLabel>
                    <Select
                      value={formData.advreqno}
                      label="Requisition No."
                      name="advreqno"
                      onChange={handleReqChange}
                      fullWidth
                    >
                      {advReq.map(req => (
                        <MenuItem key={req.id} value={req.id}>
                          {req.label} - ( ₹{req.advamount} / Date-{req.advdate} )
                        </MenuItem>
                      ))}
                    </Select>
                    </FormControl> */}
                                    <TextField
                                        className='mt-3'
                                        label="Advance Requisition No."
                                        fullWidth
                                        value={advReqId}
                                        inputProps={{ readOnly: true }}
                                        autoComplete='off'
                                    />



                                </Grid>
                                <Grid item md={6} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Advance Amount</FormLabel>
                                    <TextField className='mt-3' label="Advance Amount (₹)" type='number' name="adv_amount" fullWidth value={applicationDeteils[0].adavnce_amount} inputProps={{ readOnly: true }}
                                        autoComplete='off' required />

                                </Grid>
                                <Grid item md={12} sm={12} xs={12}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 5 }}>Adjusted Amount</FormLabel>
                                    <TextField className='mt-3' label="Adjusted Amount (₹)" type='number' name="adjusted_amount" fullWidth value={formData.adjusted_amount} inputProps={{ readOnly: true }}
                                        autoComplete='off' onChange={(e) => handleChange(e, 'adjusted_amount', null)} required />
                                </Grid>
                            </>
                        }
                       

                        {applicationDeteils[0]?.user_objection_comment && (
                            <Grid item xs={12}>
                                <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Requester comment against review</FormLabel>
                                <Box className='mt-2'>
                                    <TextField
                                        fullWidth
                                        placeholder='Comment'
                                        value={formData.user_objection_comment}
                                        multiline={true}
                                        InputProps={{
                                            readOnly: applicationDeteils[0]?.status != 5

                                        }}
                                        rows={4}
                                        className='mt-3'
                                        autoComplete='off'
                                    />
                                </Box>
                            </Grid>
                        )}
                        {/* Submit Button */}
                        {currentUserApprovalHistory[0]?.is_approved == "1" && (

                            < Approval
                                permission={permission}
                                handlePermissionChange={handlePermissionChange}
                                formData={formData}
                                handleFormChange={handleFormChange}
                                errors={errors}
                                business_unit_id={currentUserApprovalHistory[0].business_unit_id}
                                module_id={currentUserApprovalHistory[0].mid}
                                approvar_user={currentUserApprovalHistory[0].approvar_user}
                                approval_leavel={currentUserApprovalHistory[0].approval_leavel}
                            />

                        )}
                        <Grid item md={12} sm={12} xs={12} >
                            <PermissionTab approvalHistory={approvalHistory} />
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Box >
    )
};

export default TravelExpenseForm;
