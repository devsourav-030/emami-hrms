'use client'

// React Imports
import { useState, useEffect } from 'react';

import Link from 'next/link'

import dynamic from 'next/dynamic';

import { useRouter } from 'next/navigation';

import { ToWords } from 'to-words';

// MUI Imports
import { FormControl, Select, MenuItem, InputLabel } from '@mui/material';
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import InputAdornment from '@mui/material/InputAdornment'
import { TextField, FormLabel } from '@mui/material';
import Divider from '@mui/material/Divider'
import axios from 'axios';

import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

import Loader from '@/components/loder';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});



const AdvancaRequisitionForm = ({ advanceTypes, loan }) => {
  const initialData = {
    total_bill_amount: '',
    purpose: '',
    advance_type_id: '',
    installment_no: '0',
    installment_amount: '0',
  }

  const [loanAmount, setLoanAmount] = useState(loan)

  const toWords = new ToWords();
  const router = useRouter();
  const [userFullName, setuserFullName] = useState('');
  const [userJobTitle, setuserJobTitle] = useState('');
  const [UserName, setUserName] = useState('');

  const [errormessage, setErrorMessage] = useState('');
  const [words, setWords] = useState('');
  const [loading, setLoading] = useState(false);

  const [department, setdepartment] = useState("")
  const [userBusinessUnitId, setuserBusinessUnitId] = useState("")
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({})
  const [successmessage, setSuccessMessage] = useState("");

  const token = JSON.parse(window.localStorage.getItem('tokenData'));
  let AmountLimitationLock = true;
  let LimitAmount = 0;
  const userBasicRate = token.userBasicRate;
  const userBasicRateAccess = token.userBasicRateAccess;



  if (userBasicRateAccess == 'N') {
    AmountLimitationLock = false;
  } else {
    AmountLimitationLock = true;
    LimitAmount = userBasicRate * 3 - loanAmount;
  }

  useEffect(() => {

    setuserBusinessUnitId(token.userBusinessUnitId);
    setuserFullName(token.userprefix + ' ' + token.userfirstname + ' ' + token.userlastname);
    setuserJobTitle(token.userJobTitle);
    setUserName(token.username);
    setdepartment(token.userDepartment)
  }, [])

  useEffect(() => {
    const { total_bill_amount, installment_no, advance_type_id } = formData;

    if (advance_type_id != '6' && installment_no) {
      const calculated = Number(total_bill_amount) / Number(installment_no);
      const formatted = isFinite(calculated) ? calculated.toFixed(2) : '0';

      if (formData.installment_amount !== formatted) {
        setFormData(prev => ({ ...prev, installment_amount: formatted }));
      }
    } else if (formData.installment_amount !== '0') {
      setFormData(prev => ({ ...prev, installment_amount: '0' }));
      setFormData(prev => ({ ...prev, installment_no: '0' }));
    }
  }, [formData.total_bill_amount, formData.installment_no, formData.advance_type_id]);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));

    if (field === 'total_bill_amount') {
      setWords(toWords.convert(Number(value) || 0));
    }
  };



  const validateForm = () => {
    const newErrors = {};

    // Validate purpose field (trimmed and required)
    if (!formData.purpose?.trim()) {
      newErrors.purpose = 'Purpose of applying for Advance is required.';
    }

    // Validate total_bill_amount (must be greater than 0)
    if (!formData.total_bill_amount || Number(formData.total_bill_amount) <= 0) {
      newErrors.total_bill_amount = 'Total amount must be greater than 0.';
    }

    // If AmountLimitationLock is true, total_bill_amount must not exceed LimitAmount.
    if (AmountLimitationLock && Number(formData.total_bill_amount) > LimitAmount) {
      newErrors.total_bill_amount = `Advance amount cannot exceed ${LimitAmount}.`;
    }

    // If advance type 6, require installment_no
    if (formData.advance_type_id != '6') {
      if (!formData.installment_no || Number(formData.installment_no) < 1) {
        newErrors.installment_no = 'Number of installments is required.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    if (!validateForm()) return
    formData.employee_id = UserName;
    formData.userBusinessUnitId = userBusinessUnitId;
    formData.userFunctionHead = token.userFunctionHead;
    formData.userDepartmentHead = token.userDepartmentHead;
    formData.userSectionHead = token.userSectionHead;
    formData.module_id = formData.advance_type_id == '6' ? 26 : 21


    try {
      setLoading(true);
      const response = await axios.post("/api/self-service/advance-requisition/save", formData);

      setSuccessMessage('')
      setErrorMessage('')

      if (response.data.status === 200) {
        setLoading(false);
        setSuccessMessage(response.data.message);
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

  if (loading) {
    return <Loader />;
  }


  return (
    <Box className=' m-auto p-4 mt-6'>
      <Alert
        severity="error"
        className="bg-gray-50 border-l-4 border-red-500 shadow-md p-4 flex justify-around"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Box>
            <AlertTitle className="font-semibold text-lg text-red-600">
              Conditions for Application of Salary Advance:
            </AlertTitle>

            <ul className="list-disc list-inside text-gray-700 space-y-1 ml-0">
              <li><span className="font-medium">Marriage:</span> Self or relatives</li>
              <li><span className="font-medium">Higher Education:</span> Son & Daughter</li>
              <li><span className="font-medium">Medical Treatment:</span> Self & Family Member</li>
              <li><span className="font-medium">Death Cases</span></li>
            </ul>

          </Box>
          <Box>
            <AlertTitle className="font-semibold text-lg text-red-600">
              Terms of Salary Advance:
            </AlertTitle>

            <div className="text-gray-700 space-y-2">
              <p>
                <span className="font-medium">Payment:</span>
                <ul className="list-disc list-inside ml-0">
                  <li>For Permanent Employees: The maximum advance pay is 3 times the Basic Salary.</li>
                  <li>Advance to be paid once a year.</li>
                </ul>
              </p>

              <p>
                <span className="font-medium">Recovery:</span> Advance payment has to be recovered in 10 installments.
              </p>

              <p className="text-green-600 font-medium">
                <span className="font-medium">Exception:</span> No advance deduction in the month of Durga Puja.
              </p>
            </div>
          </Box>
        </div>

      </Alert>
      <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 ">
        <Typography className='capitalize font-semibold text-2xl text-primary ms-5 mb-6'>Advance Requisition</Typography>
      </Box>

      <Divider variant="middle" className='mb-2' />
      <div style={{ color: "red", textAlign: "center" }}>{errormessage}</div>
      <div style={{ color: "green", textAlign: "center" }}>{successmessage}</div>
      <form onSubmit={handleSubmit} className='px-6'>

        <Grid container spacing={5}>

          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
            <TextField
              fullWidth
              placeholder='Name'
              value={userFullName}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-user-3-line' />
                  </InputAdornment>
                )
              }}
              className='mt-3'
              autoComplete='off'
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>
            <TextField
              fullWidth
              placeholder='Department'
              value={department}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>

                    <i className='ri-briefcase-line' />
                  </InputAdornment>
                )
              }}
              className='mt-3'
              autoComplete='off'
            />
          </Grid>

          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Designation</FormLabel>
            <TextField
              fullWidth
              placeholder='Enter Designation'
              value={userJobTitle}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-briefcase-line' />
                  </InputAdornment>
                )
              }}


              className='mt-3'

            />

          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Empcode</FormLabel>
            <TextField
              fullWidth
              placeholder='Empcode'
              value={token.userEmployeeID}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-user-3-line' />
                  </InputAdornment>
                )
              }}
              className='mt-3'
              autoComplete='off'
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>SAP ID</FormLabel>
            <TextField
              fullWidth
              placeholder='SAP ID'
              value={UserName}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-briefcase-line' />
                  </InputAdornment>
                )
              }}

              className='mt-3'
              autoComplete='off'
            />

          </Grid>
          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Purpose</FormLabel>

            <FormControl fullWidth className='mt-3'>
              <InputLabel id='permission-label'>Purpose</InputLabel>
              <Select
                value={formData.advance_type_id}
                label='Purpose'
                onChange={(e) => {
                  handleFormChange('advance_type_id', e.target.value);
                }}
                InputLabel={{
                  shrink: true,
                }}
                required
              >
                <MenuItem key='0' value=''>Select One</MenuItem>

                {advanceTypes.map((advType, index) => (
                  <MenuItem key={index} value={advType.id}>{advType.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Advance Amount</FormLabel>
            <TextField
              fullWidth
              placeholder='Advance Amount'
              type='text'
              value={formData.total_bill_amount}
              onChange={(e) => {

                if (!isNaN(e.target.value) && Number(e.target.value) >= 0) {
                  setWords(toWords.convert(Number(e.target.value)));
                  handleFormChange('total_bill_amount', e.target.value);
                }

              }}
              min={0}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-money-rupee-circle-line' />
                  </InputAdornment>
                ),
                max: AmountLimitationLock ? LimitAmount : undefined,

              }}
              error={!!errors.total_bill_amount}
              helperText={errors.total_bill_amount}
              className='mt-3'
              required
              autoComplete='off'
            />
          </Grid>

          <Grid item md={6} sm={12} xs={12} >
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Advance Amount(In Rupees)</FormLabel>
            <TextField
              fullWidth
              placeholder='Rupees'
              value={words === "Zero" ? "" : words}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-money-rupee-circle-line' />
                  </InputAdornment>
                )
              }} className='mt-3 mb-5'
              autoComplete="off" />
          </Grid>
          {/* Show installments only if purpose id === 6 */}
          {formData.advance_type_id != '6' && (
            <>
              <Grid item md={6} sm={12} xs={12} >
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Number of installments</FormLabel>

                <FormControl fullWidth className='mt-3'>
                  <InputLabel id='permission-label'>Installment</InputLabel>
                  <Select
                    value={formData.installment_no}
                    label='Purpose'
                    onChange={(e) => {
                      handleFormChange('installment_no', e.target.value);
                    }}
                    InputLabel={{
                      shrink: true,
                    }}
                    required
                    helperText={errors.installment_no}
                  >
                    <MenuItem key='0' value='0'>Select One</MenuItem>

                    {[...Array(10).keys()].map((num) => (
                      <MenuItem key={num + 1} value={`${num + 1}`}>
                        {num + 1}
                      </MenuItem>
                    ))}


                  </Select>
                  {errors.installment_no && (
                    <Typography color="error" variant="body2">
                      {errors.installment_no}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item md={6} sm={12} xs={12} >
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Installment Amount</FormLabel>
                <TextField
                  fullWidth
                  placeholder='Installment Amount'
                  value={formData.installment_amount}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='ri-money-rupee-circle-line' />
                      </InputAdornment>
                    )
                  }}

                  className='mt-3'
                  autoComplete='off'
                />

              </Grid>
            </>
          )}

          <Grid item xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25 }}>Description of Concern</FormLabel>
            <Box className='mt-2'>
              <TinyMceEditor
                init={{
                  menubar: false,
                  plugins: [
                    'advlist',
                    'anchor',
                    'autolink',
                    'link',
                    'lists',
                    'searchreplace',
                    'table',
                    'wordcount',
                    'code',
                    'directionality'

                  ],
                  toolbar:
                    'undo redo | blocks | ' +
                    'bold italic underline forecolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'code directionality media table preview image emoticons',
                  content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                }}

                // onEditorChange={content => setconcernDetails(content)}
                onEditorChange={content => handleFormChange('purpose', content)}
                required
                error={!!errors.purpose}
                helperText={errors.purpose}
              />
            </Box>
            {/* Validation Error Message */}
            {errors.purpose && (
              <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>
                {errors.purpose}
              </Typography>
            )}
          </Grid>

        </Grid>
        {/* <div style={{ color: "green", textAlign: "center" }}>{formSuccess}</div> */}

        <Box className='flex justify-end'>
          <Button variant='contained' className='mt-3' type='submit'> Submit </Button>
        </Box>
      </form>
    </Box >
  )
}

export default AdvancaRequisitionForm
