import React, { useState, useEffect } from 'react';

import { useSearchParams, useRouter } from 'next/navigation';



import axios from 'axios';
import dayjs from 'dayjs';
import { Button, Grid, Card, Typography, Box, Alert, AlertTitle } from '@mui/material';

import DynamicDatePicker from '@/components/date-picker/datePicker';
import Loader from '@/components/loder';
import VehicleRequirement from "./vehicle-requirement/index";

const ReportForm = ({ FromTitle, alert, approval_id }) => {
    const searchParams = useSearchParams();
    const getstartDate = searchParams.get('startDate');
    const getendDate = searchParams.get('endDate');
    const token = JSON.parse(localStorage.getItem('tokenData')) || {};

    const [formData, setFormData] = useState({
        fromDate: '',
        toDate: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [branch, setBranch] = useState([]);
    const [rows, setRows] = useState([]);
    const [alertMsg, setAlertMsg] = useState(null);
    const [applicationDeteils, setApplicantDetails] = useState([]);
    const [approvalHistory, setApprovalHistory] = useState([]);

    const [searchparam, setSearchparam] = useState(false);

    useEffect(() => {
        if (getstartDate && getendDate) {
            let x = {
                fromDate: getstartDate,
                toDate: getendDate,
            };

            setFormData(x);
            setSearchparam(true);
        }
    }, [getendDate, getstartDate]);

    useEffect(() => {
        if (searchparam === true) {
            handleSubmit();

        }
    }, [searchparam]);

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
        setErrors({ ...errors, [field]: '' });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.branch) newErrors.branch = 'Branch is required';
        if (!formData.fromDate) newErrors.fromDate = 'From Date is required';
        if (!formData.toDate) newErrors.toDate = 'To Date is required';

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        if (e) {
            e.preventDefault();
        }

        //if (!validateForm()) return;

        setRows([]);


        const formattedData = {
            fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
            moduleid: '18',
            approver: token.username,
        };


        setLoading(true);

        try {
            const response = await axios.post('/api/self-service/vehicle-requirement/approval/search', formattedData);

            if (response.status === 200 && response.data.length > 0) {
                const mappedData = response.data.map(item => ({
                    vhrid: item.module_item_id,
                    request_id: item.request_id,
                    name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                    sapid: item.employee_id,
                    designantion: item.job_title,
                    department: item.department,
                    purpose: item.purpose,
                    applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                    status: item.status_name,
                    approvalId: item.approval_id,
                }));

                setRows(mappedData);
            } else {
                setAlertMsg(<Alert severity="error"><AlertTitle>No data found for the selected date range.</AlertTitle></Alert>);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setAlertMsg(<Alert severity="error"><AlertTitle>An error occurred while fetching data.</AlertTitle></Alert>);
        } finally {
            setLoading(false);
            setTimeout(() => setAlertMsg(null), 2000);
        }
    };



    return (
        <>
            <Card className="text-center p-4 py-8">
                <Typography component='h3' color='primary' className='font-semibold text-2xl mb-3'>
                    {FromTitle}
                </Typography>
                <form onSubmit={handleSubmit} style={{ width: '100%', margin: 'auto' }}>
                    <Grid container spacing={5} className='flex justify-center items-center'>
                        {alert && <Grid item md={12} xs={12}>{alert}</Grid>}
                        {alertMsg && <Grid item md={12} xs={12}>{alertMsg}</Grid>}

                        <Grid item md={4} xs={12}>
                            <Box className='mt-3'>
                                <DynamicDatePicker
                                    defaultValue={formData.fromDate}
                                    label='From Date'
                                    name='fromDate'
                                    value={formData.fromDate || ''}
                                    inputProps={{ required: true }}
                                    onChange={e => handleFormChange('fromDate', e.target.value)}

                                    //minDays={0}
                                    maxDays={0}
                                />
                            </Box>
                        </Grid>

                        <Grid item md={4} xs={12}>
                            <Box className='mt-3'>

                                <DynamicDatePicker
                                    defaultValue={formData.toDate}
                                    label='To Date'
                                    name='toDate'
                                    value={formData.toDate || ''}
                                    inputProps={{ required: true }}
                                    onChange={e => handleFormChange('toDate', e.target.value)}
                                    minDate={formData.fromDate}
                                    maxDays={0}
                                />
                            </Box>
                        </Grid>

                        <Grid item md={2} xs={12} className='flex items-center'>
                            <Box className='flex items-center'>
                                <Button variant='contained' type='submit' className='mt-2 p-2 px-8'>Search Requirement</Button>
                            </Box>
                        </Grid>
                    </Grid>
                    {loading && <Loader />}
                </form>
            </Card>
            {rows.length > 0 && <VehicleRequirement rows={rows} applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} approval_id={approval_id} formattedData={formData} />}
        </>

    );
};

export default ReportForm;
