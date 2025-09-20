'use client'

// React Imports
import { useState, useEffect } from 'react'

import { useRouter } from 'next/navigation'

import axios from 'axios';

// Next Imports
//import Link from 'next/link'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Divider, { dividerClasses } from '@mui/material/Divider';
import AccountDetails from '@/views/account-settings/account/AccountDetails'

// import Loader from '../../components/loder';

// Vars

const languageData = ['English', 'Arabic', 'French', 'German', 'Portuguese']

const ProfileDetails = () => {
  const router = useRouter();
  const [userFirstName, setUserFirstName] = useState('');
  const [userLastName, setUserLastName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userMobile, setUserMobile] = useState('');
  const [userDepartment, setUserDepartment] = useState('');
  const [userDesignation, setUserDesignation] = useState('');
  const [userName, setUserUsername] = useState('');
  const [userGender, setUserGender] = useState('');
  const [viewUserDetails, setViewUserDetails] = useState(false);


  //const [userProfilePicture, setUserProfilePicture] = useState('');
  const [userID, setUserID] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
      const tokenData = localStorage.getItem('tokenData');
      const parsedData = JSON.parse(tokenData);

      const response = await axios.post('/api/hr/employee/get-employee', {
        userID: parsedData.id,
      });

      if (response.status === 200) {
        const data = response.data[0]; // Assuming the API returns an array
        setUserFirstName(data.first_name);
        setUserLastName(data.last_name);
        setUserEmail(data.email);
        setUserMobile(data.mobile);
        setUserDepartment(data.department);
        setUserUsername(data.emp_sap_id);
        setUserID(data.id);
        setUserDesignation(data.designation);

        const profilePicSrc = data.profile_picture
        ? `/upload/profile-image/${data.profile_picture}`
        : '/images/avatars/1.png';

        setImgSrc(profilePicSrc);
        console.log(data);
      }
      } catch (error) {
      console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);
  
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png');
  const [fileInput, setFileInput] = useState('')
  const [language, setLanguage] = useState(['English'])
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {

    const tokenData = localStorage.getItem('tokenData');
    const parsedData = JSON.parse(tokenData);
    console.log(tokenData);
    setUserFirstName(parsedData.userfirstname);
    setUserLastName(parsedData.userlastname);
    setUserEmail(parsedData.userEmail);
    setUserMobile(parsedData.userMobile);
    setUserDepartment(parsedData.userDepartment);
    setUserUsername(parsedData.username);

    setUserID(parsedData.id);
    setUserDesignation(parsedData.userJobTitle);

    const profilePicSrc = parsedData.userProfilePicture
      ? `/upload/profile-image/${parsedData.userProfilePicture}`
      : '/images/avatars/1.png';

    setImgSrc(profilePicSrc);
  }, []);



 
  const handleFileInputChange = async (file) => {
    const reader = new FileReader()
    const { files } = file.target

    if (files && files.length !== 0) {
      const imgFromData = new FormData();

      imgFromData.append('profileImage', files[0]);

      imgFromData.append('userID', userID);

      try {

        const response = await axios.post('/api/profile-image-upload', imgFromData, {

          headers: { 'Content-Type': 'multipart/form-data' }
        });


        if (response.status === 200) {
          const tokenData = localStorage.getItem('tokenData');
          const parsedData = JSON.parse(tokenData);

          setImgSrc(response.data.filePath)

          parsedData.userProfilePicture = response.data.fileName;
          localStorage.setItem('tokenData', JSON.stringify(parsedData));
          setSuccessMessage(response.data.message);
          setErrorMessage('');
          setTimeout(() => {
            window.location.reload();
          }, 200);
        } else {
          setErrorMessage(response?.data?.error)
        }
      } catch (error) {
        setErrorMessage(error.response?.data?.error || 'Error uploading image')
        setSuccessMessage('')
      }
    }
  }


  // if (loading) {
  //   return <Loader />; // You can customize this loading indicator
  // }
  const handleViewDetails = () => {
    setViewUserDetails(true);
  }

  return viewUserDetails ? (
    <AccountDetails />
  ) : (

    <div className='flex flex-col  relative'>
      <Card>
        <CardContent className='m-3'>
          <Grid container spacing={2}>
            <Grid size md={5} xs={12} sm={12}>
              <div className='flex max-sm:flex-col items-center mr-3 pr-3'>
                <div className='flex flex-grow flex-col gap-4'>
                  <div>
                    {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                    {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
                  </div>
                  <img
                    height={150}
                    width={150}
                    className='rounded md:m-0 sm:m-auto xs:m-auto'
                    src={imgSrc}
                    alt='Profile'
                  />
                   <Typography variant='p' className='text-sm md:text-left sm:text-center xs:text-center my-5'>
                    Allowed JPG, GIF or PNG,  Passport size photograph, with blue Background, and Max size of the file  800K
                  </Typography>
                  <div className='flex flex-col sm:flex-row gap-4 md:justify-start sm:justify-center xs:justify-center'>
                    <Button component='label' size='small' variant='contained' htmlFor='account-settings-upload-image mb-3'>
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
                    {/* <Button size='small' variant='outlined' color='error' onClick={handleFileInputReset}>
                          Reset
                        </Button> */}
                  </div>
                 
                  {/* {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>} */}
                </div>

              </div>
            </Grid>
            <Grid container spacing={2} md={7} xs={12} sm={12} className='border-l-2 border-gray-200 xs:border-none md:pl-6 sm:py-6'>
            
                <Grid item xs={12}>
                  <Typography variant='h6' sx={{ fontWeight: 'bold', paddingTop: 2 }} gutterBottom>
                    About
                  </Typography>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-user-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Full Name:</span> {userFirstName} {userLastName}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-profile-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Department:</span> {userDepartment}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-flag-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Designation:</span> {userDesignation}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-emphasis-cn' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>User SAP ID:</span> {userName}
                    </Typography>
                  </Grid>
                </Grid>

                {/* Gender Field */}
                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-user-community-line' />
                    </IconButton>
                  </Grid>
                  <Grid item >
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Gender:</span> {/* Add Gender here */}
                    </Typography>
                  </Grid>
                </Grid>

                {/* Contacts Section */}
                <Grid item xs={12}>
                  <Typography variant='h6' sx={{ fontWeight: 'bold', paddingTop: 3 }} gutterBottom>
                    Contacts
                  </Typography>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-phone-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Contact:</span> {userMobile}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container alignItems='center' spacing={1}>
                  <Grid item>
                    <IconButton size='small' className='text-facebook'>
                      <i className='ri-mail-line' />
                    </IconButton>
                  </Grid>
                  <Grid item xs>
                    <Typography variant='body2' className='sentencecase'>
                      <span className='font-semibold text-gray-700'>Email:</span> {userEmail}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid container alignItems='center' spacing={1} className='flex justify-end mt-4'>
                  <Button variant='contained' onClick={handleViewDetails}>View Details</Button>
                </Grid>

            </Grid>
          </Grid>
        </CardContent>
      </Card>


    </div>

  )
}


export default ProfileDetails
