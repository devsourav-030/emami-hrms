'use client'

// React Imports
import { useState }
  from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Chip from '@mui/material/Chip'
import ProfileDetails from '@views/profile/profile'
import Divider from '@mui/material/Divider';

// Vars
const initialData = {
  firstName: '',
  lastName: '',
  dob: '',
  aadhar: '',
  gender: '',
  maritalStatus: '',
  nationality: '',
  bloodGroup: '',
  permanentAddress: '',
  currentAddress: '',
  mobileNumber: '',
  personalEmail: '',
  officialEmail: '',
  emergencyContact: '',
  // fatherName: '',
  // motherName: '',
  // spouseName: '',
  // childrenName: '',
  dateOfJoining: '',
  department: '',
  qualification: '',
  bankAccount: '',
  imgSrc: '',
}


const languageData = ['English', 'Arabic', 'French', 'German', 'Portuguese']

const AccountDetails = ({ accountDetails, editAccess }) => {

  //console.log('AccountDetails', accountDetails)
  console.log('editAccess', editAccess)
  // States
  const [formData, setFormData] = useState(initialData)
  const [fileInput, setFileInput] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')
  const [language, setLanguage] = useState(['English'])
  const [setBack, setSetBack] = useState(false);
  const [user, setUser] = useState('')


  useState(() => {
    if (accountDetails) {
      setFormData({
        ...formData,
        firstName: accountDetails.firstname || '',
        lastName: accountDetails.lastname || '',
        dob: accountDetails.date_of_birth ? accountDetails.date_of_birth.split('T')[0] : '',
        aadhar: accountDetails.uan || '',
        gender: accountDetails.gender?.toLowerCase() || '',
        maritalStatus: '', // Assuming marital status is not provided in accountDetails
        nationality: '', // Assuming nationality is not provided in accountDetails
        bloodGroup: accountDetails.blood_group || '',
        permanentAddress: accountDetails.permanent_address || '',
        currentAddress: accountDetails.present_address || '',
        mobileNumber: accountDetails.mobile || '',
        personalEmail: accountDetails.email || '',
        officialEmail: '', // Assuming official email is not provided in accountDetails
        emergencyContact: '', // Assuming emergency contact is not provided in accountDetails
        dateOfJoining: accountDetails.joining_date ? accountDetails.joining_date.split('T')[0] : '',
        department: accountDetails.department || '',
        qualification: accountDetails.qualification || '',
        bankAccount: accountDetails.bank_ac_no || '',
        imgSrc: `/images/${accountDetails.profile_picture}` || '',
        //hr_menu_access: accountDetails.hr_menu_access || '',
      })
    }
    setImgSrc(accountDetails.profile_picture ? `/upload/profile-image/${accountDetails.profile_picture}` : '/images/avatars/1.png');
    setUser(accountDetails.emp_sap_id)
  }, [accountDetails])


  const handleDelete = value => {
    setLanguage(current => current.filter(item => item !== value))
  }

  const handleChange = event => {
    setLanguage(event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }


  const handleFileInputChange = file => {
    const reader = new FileReader()
    const { files }
      = file.target

    if (files && files.length !== 0) {
      reader.onload = () => setImgSrc(reader.result)
      reader.readAsDataURL(files[0])

      if (reader.result !== null) {
        setFileInput(reader.result)
      }
    }
  }

  const handleFileInputReset = () => {
    setFileInput('')

    setImgSrc('/images/avatars/1.png')
    resetData = {

    }
  }

  const handleCancel = () => {
    setSetBack(true);
  }

  return setBack ? (<ProfileDetails userid={user} />)
    : (
      <Card>
        <div className='flex max-sm:flex-col items-center justify-center bg-gradient-to-b from-[#a5d3ff] via-[#abd7ff] via-15% to-[#ffffff] py-5'>
          <img height={200}
            width={200}
            style={{ borderRadius: '50%', padding: '5px' }}
            className='bg-slate-100 shadow-[0px_0px_40px_0px_rgb(173,216,255)]'
            src={imgSrc}
            alt='Profile'
          />
          {/* {editAccess ? (
              <div className='flex flex-grow flex-col gap-4'>
                <div className='flex flex-col sm:flex-row gap-4'>
                  <Button
                    component='label'
                    size='small'
                    variant='contained'
                    htmlFor='account-settings-upload-image'
                  >
                    Upload New Photo
                    <input
                      hidden
                      type='file'
                      value={fileInput}
                      accept='image/png, image/jpeg'
                      onChange={handleFileInputChange}
                      id='account-settings-upload-image'
                    />
                  </Button>
                  <Button
                    size='small'
                    variant='outlined'
                    color='error'
                    onClick={handleFileInputReset}
                  >
                    Reset
                  </Button>
                </div>
                <Typography className='font-medium'>
                  Passport size photograph, with blue background (Allowed JPG, GIF, or PNG. Max size 800KB)
                </Typography>
              </div>
            ) : null} */}


        </div>
        <CardContent sx={{ maxHeight: '65dvh' }} className=' text-white overflow-y-scroll'>

          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={5}>
              <Grid item xs={12}
                sm={12}
                className='mt-4 mb-2'>
                <Divider>
                  <Chip label="Personal Details"
                    size="small"
                    className='px-2 py-2 text-sm font-medium text-white bg-primary '
                  />
                </Divider>
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Full Name'
                  placeholder='As per official documents'
                  value={formData.firstName}
                  onChange={e => handleFormChange('firstName', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Last Name'
                  placeholder='As per official documents'
                  value={formData.lastName}
                  onChange={e => handleFormChange('lastName', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Date of Birth'
                  type='date'
                  value={formData.dob}
                  onChange={e => handleFormChange('dob', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Aadhar Number'
                  value={formData.aadhar}
                  onChange={e => handleFormChange('aadhar', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <FormControl fullWidth disabled={!editAccess}>
                  <InputLabel>Gender</InputLabel>
                  <Select value={formData.gender}
                    onChange={e => handleFormChange('gender', e.target.value)}
                    label="Gender"
                    disabled={editAccess}
                  >
                    <MenuItem value='male'>Male</MenuItem>
                    <MenuItem value='female'>Female</MenuItem>
                    <MenuItem value='other'>Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <FormControl fullWidth disabled={!editAccess}>
                  <InputLabel>Marital Status</InputLabel>
                  <Select value={formData.maritalStatus}
                    onChange={e => handleFormChange('maritalStatus', e.target.value)}
                    label="Marital Status" disabled={editAccess} >
                    <MenuItem value='single'>Single</MenuItem>
                    <MenuItem value='married'>Married</MenuItem>
                    <MenuItem value='divorced'>Divorced</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Nationality'
                  value={formData.nationality}
                  onChange={e => handleFormChange('nationality', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Blood Group'
                  value={formData.bloodGroup}
                  onChange={e => handleFormChange('bloodGroup', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Permanent Address'
                  value={formData.permanentAddress}
                  onChange={e => handleFormChange('permanentAddress', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Current Residential Address'
                  value={formData.currentAddress}
                  onChange={e => handleFormChange('currentAddress', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Mobile Number'
                  value={formData.mobileNumber}
                  onChange={e => handleFormChange('mobileNumber', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Email ID (Personal)'
                  value={formData.personalEmail}
                  onChange={e => handleFormChange('personalEmail', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Email ID (Official)'
                  value={formData.officialEmail}
                  onChange={e => handleFormChange('officialEmail', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Emergency Contact Details'
                  value={formData.emergencyContact}
                  onChange={e => handleFormChange('emergencyContact', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>

              {/* Official Details */}
              <Grid item xs={12}
                sm={12}
                className='mt-4 mb-2'>
                <Divider>
                  <Chip label="Official Details"
                    size="small"
                    className='px-2 py-2 text-sm font-medium text-white bg-primary '
                  />
                </Divider>
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Date of Joining'
                  type='date'
                  value={formData.dateOfJoining}
                  onChange={e => handleFormChange('dateOfJoining', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Department & Designation'
                  value={formData.department}
                  onChange={e => handleFormChange('department', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Highest Qualification'
                  value={formData.qualification}
                  onChange={e => handleFormChange('qualification', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                sm={6}>
                <TextField InputLabelProps={{ shrink: true }}
                  fullWidth label='Bank Account Number'
                  value={formData.bankAccount}
                  onChange={e => handleFormChange('bankAccount', e.target.value)}
                  InputProps={{
                    readOnly: editAccess
                  }}
                />
              </Grid>
              <Grid item xs={12}
                className='flex gap-2 justify-end'>
                {!editAccess &&
                  (
                    <Button variant='contained'
                      type='submit'
                    //disabled={!editAccess}
                    >Save Changes</Button>
                  )

                }
                <Button variant='outlined'
                  type='reset'
                  color='secondary'
                  onClick={handleCancel}>Back</Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    )
}

export default AccountDetails
