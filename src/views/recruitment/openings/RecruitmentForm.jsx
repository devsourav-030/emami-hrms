'use client'

// React Imports
import { useState, useEffect } from 'react'
import * as React from 'react'

import dynamic from 'next/dynamic';

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormLabel from '@mui/material/FormLabel'
import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Autocomplete from '@mui/material/Autocomplete'
import axios from 'axios'
import dayjs from 'dayjs';


const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false,
});



import Link from '@components/Link'
import Loader from '@components/loder'
import DynamicDatePicker from '@/components/date-picker/datePicker'


/* Internal Component Imports */


const RecruitmentForm = ({ vacant, department, vacancyno }) => {
  const initialData = {
    inplaceof: '',
    resignationdate: '',
    lastWorkingDay: '',
    position: '',
    vacantForm: '',
    department: '',
    section: '',
    category: 'Managerial',
    recruitmentType: 'New',
    justification: '',
    hiringMode: 'Internal',
    recommender: '',
    reqExp: '',
    reqAge: '',
    reqQualification: '',
    no_of_vacancy: '',
    vacancyno: vacancyno
  }

  const [formData, setFormData] = useState(initialData)
  const [RecruitmentType, setRecruitmentType] = useState('New')
  const [HiringMode, setHiringMode] = useState('Internal')
  const [section, setSetsection] = useState([])
  const [errormessage, setErrorMessage] = useState('')
  const [successMessage, setsuccessMessage] = useState('');
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const fetchSections = async (dept) => {
    //setLoading(true)
    try {
      const response = await axios.post('/api/section-list', { departmentId: dept }) // Ensure get is a promise
      const sections = response.data

      const formattedSections = sections.map(sec => ({
        label: sec.deptname,
        id: sec.id
      }))

      setSetsection(formattedSections) // Assuming setSetsection is a state setter
    } catch (error) {
      console.error('Error fetching section list:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleRecruitmentType = event => {
    setRecruitmentType(event.target.value)
    handleFormChange('recruitmentType', event.target.value)
  }

  const handleHiringMode = event => {
    setHiringMode(event.target.value)
    handleFormChange('hiringMode', event.target.value)
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true);

    try {
      const tokenData = localStorage.getItem('tokenData')
      const parsedData = JSON.parse(tokenData)

      const updatedFormData = {
        ...formData,
        resignationdate:
          formData.resignationdate === "" || formData.resignationdate === "0000-00-00"
            ? ""
            : dayjs(formData.resignationdate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        lastWorkingDay:
          formData.lastWorkingDay === ""
            ? ""
            : dayjs(formData.lastWorkingDay, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        module_id: 25,
        userBusinessUnitId: parsedData.userBusinessUnitId,
        userFunctionHead: parsedData.userFunctionHead,
        userDepartmentHead: parsedData.userDepartmentHead,
        userSectionHead: parsedData.userSectionHead,
        vacancyno: vacancyno,
        employee_id: parsedData.username
      }


      const response = await axios.post('/api/recruitment/openings/save', updatedFormData)

      if (response.data.status === 200) {
        setLoading(false);
        setsuccessMessage(response.data.message);
        window.location.reload();
      } else if (response.data.status === 400) {
        setLoading(false);
        setErrorMessage(response.data.message);
      } else {
        setErrorMessage(response.data.message);
        setLoading(false);
      }



    } catch (error) {
      console.log(error)
      setErrorMessage('Unable To Save Data')
    }
  }


  if (loading) {
    return <Loader /> // You can customize this loading indicator
  }

  return (
    <Card className='m-5 p-5'>
      <CardContent>
        <Box className='flex justify-center'>
          <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
            <Grid item xs={12}>
              <Box className='flex justify-between'>
                <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                  Manpower Requisition
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Form Section */}
        <div style={{ color: "green", textAlign: "center" }}> {successMessage} </div>
        <div style={{ color: 'red', textAlign: 'center' }}> {errormessage} </div>
        <form className='flex justify-center' onSubmit={handleSubmit}>
          <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
            {/* Position and Vacant Form */}
            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Position</FormLabel>
              <TextField
                fullWidth
                label=''
                variant='outlined'
                value={formData.position}
                placeholder='Enter Position'
                onChange={e => handleFormChange('position', e.target.value)}
                className='mt-3'
                required
              />
            </Grid>

            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Vacant From</FormLabel>
              <Autocomplete
                disableCloseOnSelect
                id='combo-box-demo'
                options={vacant}
                getOptionLabel={option => option.label}
                onChange={(event, newValue) => handleFormChange('vacantForm', newValue?.id || '')}
                renderInput={params => <TextField {...params} label='Vacant From' />}
                className='mt-2'
                required
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6}>
              <TextField
                fullWidth
                inputProps={{ readOnly: true }}
                label='Vacancy Ref. No.'
                value={vacancyno}
                placeholder='Vacancy Ref. No.'

              //onChange={e => handleFormChange('vacancyno', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <TextField
                fullWidth
                required
                label='Total Vacency'
                value={formData.no_of_vacancy}
                placeholder='Total Vacency'
                onChange={e => handleFormChange('no_of_vacancy', e.target.value)}
              />
            </Grid>


            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Category</FormLabel>
                <RadioGroup row value={formData.category} onChange={e => handleFormChange('category', e.target.value)}>
                  <FormControlLabel value='Managerial' control={<Radio />} label='Managerial' />
                  <FormControlLabel value='Officer/Staff' control={<Radio />} label='Officer/Staff' />
                  <FormControlLabel value='Workmen' control={<Radio />} label='Workmen' />
                </RadioGroup>
              </FormControl>
            </Grid>


            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Department</FormLabel>


              <Autocomplete
                disableCloseOnSelect
                id='department-dropdown'
                options={department}
                getOptionLabel={option => option.label}
                onChange={(event, newValue) => {
                  handleFormChange('department', newValue?.id || '');

                  if (newValue) {
                    fetchSections(newValue.id);
                  }
                }}
                renderInput={params => <TextField {...params} label='Department' />}
                className='mt-2'
                required
              />
            </Grid>

            <Grid item xs={6}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Section</FormLabel>
              <Autocomplete
                disableCloseOnSelect
                id='combo-box-demo'
                options={section}
                getOptionLabel={option => option.label}
                onChange={(event, newValue) => handleFormChange('section', newValue?.id || '')}
                renderInput={params => <TextField {...params} label='Section' />}
                className='mt-2'
                required
              />
            </Grid>

            {/* Recruitment Type */}
            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>New Positions / Replacement</FormLabel>
                <RadioGroup row value={RecruitmentType} onChange={handleRecruitmentType}>
                  <FormControlLabel value='New' control={<Radio />} label='New Positions' />
                  <FormControlLabel value='Replacement' control={<Radio />} label='Replacement' />
                </RadioGroup>
              </FormControl>
            </Grid>


            {RecruitmentType === 'Replacement' ? (
              <>
                <Grid item xs={12} sm={12} md={12}>
                  <TextField
                    fullWidth
                    label='In Place Of'
                    value={formData.inplaceof}
                    placeholder='In Place Of'
                    onChange={e => handleFormChange('inplaceof', e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={6}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Date of Resignation/Retirement</FormLabel>
                  <Box className='mt-3'><DynamicDatePicker
                    defaultValue={formData.resignationdate}
                    name='resignationdate'
                    label='Date of Resignation/Retiremen'

                    onChange={e => handleFormChange('resignationdate', e.target.value)}
                    error={!!errors.resignationdate}
                    helperText={errors.resignationdate}
                  />
                  </Box>
                </Grid>

                <Grid item xs={12} sm={12} md={6}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Last Working day</FormLabel>
                  <Box className='mt-3'>
                    <DynamicDatePicker
                      defaultValue={formData.lastWorkingDay}
                      name='lastWorkingDay'
                      label='Last Working day'

                      onChange={e => handleFormChange('lastWorkingDay', e.target.value)}
                      error={!!errors.lastWorkingDay}
                      helperText={errors.lastWorkingDay}
                    />
                  </Box>
                </Grid>
              </>
            ) : (
              <Grid item xs={12}>
                <FormLabel
                  sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }}
                  className='mb-3'
                >
                  Justification (For New Position)
                </FormLabel>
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
                  onEditorChange={content => handleFormChange('justification', content)}
                />
              </Grid>
            )}

            <Grid item xs={12}>
              <FormControl>
                <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Mode Of Hiring</FormLabel>
                <RadioGroup row value={HiringMode} onChange={handleHiringMode}>
                  <FormControlLabel value='Internal' control={<Radio />} label='Internal' />
                  <FormControlLabel value='External' control={<Radio />} label='External' />
                </RadioGroup>
              </FormControl>
            </Grid>

            {/* External Info*/}
            {HiringMode === 'External' ? (
              <>
                <Grid item xs={12} sm={12} md={6}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Experience Required (For External Hiring)</FormLabel>
                  <TextField
                    fullWidth
                    label=''
                    value={formData.reqExp}
                    placeholder='Experience'
                    onChange={e => handleFormChange('reqExp', e.target.value)}
                    className='mt-3'
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={6}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Age (For External Hiring)</FormLabel>
                  <TextField
                    fullWidth
                    label=''
                    value={formData.reqAge}
                    placeholder='Age'
                    onChange={e => handleFormChange('reqAge', e.target.value)}
                    className='mt-3'
                  />
                </Grid>

                <Grid item xs={12} sm={12} md={12}>
                  <TextField
                    fullWidth
                    label='Qualification'
                    value={formData.reqQualification}
                    placeholder=' Qualification'
                    onChange={e => handleFormChange('reqQualification', e.target.value)}
                    rows={4}
                    multiline
                  />
                </Grid>
              </>
            ) : (
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Name Of Person Recommended (In Case Of Internal Hiring)'
                  value={formData.recommender}
                  placeholder='Name Of Person Recommended (In Case Of Internal Hiring)'
                  onChange={e => handleFormChange('recommender', e.target.value)}
                />
              </Grid>
            )}

            <Grid item xs={12} sm={12} md={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>
                Job Description
              </FormLabel>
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
                onEditorChange={content => handleFormChange('jobDescription', content)}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black', marginBottom: 25, paddingBottom: 20 }} className='mb-3'>
                Remarks
              </FormLabel>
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
                onEditorChange={content => handleFormChange('remarks', content)}
              />
            </Grid>


            {/* Submit and Cancel Buttons */}
            <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
              <Button variant='contained' type='submit'>
                Submit
              </Button>

            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default RecruitmentForm
