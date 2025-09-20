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
import Box from '@mui/material/Box'

// import Loader from '../../components/loder';

// Vars

const ProfileDetails = ({ userid }) => {
  const router = useRouter();
  const [userFirstName, setUserFirstName] = useState('');
  const [userLastName, setUserLastName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userMobile, setUserMobile] = useState('');
  const [userDepartment, setUserDepartment] = useState('');
  const [userDesignation, setUserDesignation] = useState('');
  const [userName, setUserUsername] = useState('');
  const [viewUserDetails, setViewUserDetails] = useState(false);
  const [userGender, setUserGender] = useState('');

  //const [userProfilePicture, setUserProfilePicture] = useState('');
  const [userProfile, setUserProfile] = useState('');
  const [userHrAccess, setUserHrAccess] = useState('');

  const [userID, setUserID] = useState('');
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png');
  const [profieImg, setProfieImg] = useState('0');
  const [fileInput, setFileInput] = useState('')
  const [language, setLanguage] = useState(['English'])
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const tokenData = localStorage.getItem('tokenData');
  const parsedData = JSON.parse(tokenData);

  const fetchData = async (userid) => {
    try {

      const response = await axios.post('/api/hr/employee/get-employee', {
        userID: userid,
      });
      //console.log('Response:', response.data[0]);
      if (response.status === 200) {
        const data = response.data[0]; // Assuming the API returns an array

        setUserFirstName(data.firstname);
        setUserLastName(data.lastname);
        setUserEmail(data.email);
        setUserMobile(data.mobile);
        setUserDepartment(data.department);
        setUserUsername(data.emp_sap_id);
        setUserID(data.id);
        setUserDesignation(data.job_title);
        setUserGender(data.gender);

        const profilePicSrc = data.profile_picture
          ? `/upload/profile-image/${data.profile_picture}`
          : '/images/avatars/1.png';

        setImgSrc(profilePicSrc);
        setProfieImg(data.profile_picture ? '1' : '0');
        setUserProfile(data)
        //console.log(data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    const tokenData = localStorage.getItem('tokenData');
    const parsedData = JSON.parse(tokenData);
    //console.log('Parsed Data:', parsedData);
    const menuAccess = parsedData.userHRMenuAccess;
    //console.log('menuAccess:', menuAccess);
    setUserHrAccess(menuAccess);
    //console.log('User HR Access:', userHrAccess);


    fetchData(userid);
  }, [userid]);



  const handleChange = event => {
    setLanguage(event.target.value)
  }

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleFileInputChange = async (file) => {
    const reader = new FileReader()
    const { files } = file.target

    if (files && files.length !== 0) {
      const imgFromData = new FormData();

      imgFromData.append('profileImage', files[0]);
      imgFromData.append('userID', userid);

      try {

        const response = await axios.post('/api/profile-image-upload', imgFromData, {

          headers: { 'Content-Type': 'multipart/form-data' }
        });


        if (response.status === 200) {


          setImgSrc(response.data.filePath)

          parsedData.userProfilePicture = response.data.fileName;
          localStorage.setItem('tokenData', JSON.stringify(parsedData));
          setSuccessMessage(response.data.message);
          setErrorMessage('');
          setTimeout(() => {
            //window.location.reload();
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
  const handleFileInputReset = async (userID) => {
    setFileInput('')
    setProfieImg('0')
    setImgSrc('/images/avatars/1.png');
    try {
      const response = await axios.post('/api/profile-image-reset', { userID: userid }, {
        headers: { 'Content-Type': 'application/json' }
      });
      if (response.status === 200) {
        parsedData.userProfilePicture = "";
        localStorage.setItem('tokenData', JSON.stringify(parsedData));
        setSuccessMessage(response.data.message);
        setErrorMessage('');
        setTimeout(() => {
          //setSuccessMessage('123');
          //window.location.reload();
        }, 2000);
      } else {
        setErrorMessage(response?.data?.error || 'Unexpected error occurred');
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.error || 'Error resetting profile image');
      setSuccessMessage('');
    }

  }
  const handleViewDetails = () => {
    setViewUserDetails(true);
  }
  return viewUserDetails ? (
    <AccountDetails accountDetails={userProfile} editAccess={userHrAccess} />
  ) : (

    <Card className='w-full shadow-[0px_5px_15px_-3px_rgba(0,_0,_0,_0.2)] bg-gradient-to-br from-slate-50 to-slate-200 rounded-2xl'>
      <CardContent className='m-3'>

        <Grid container spacing={2}>
          <Grid item md={12}>
            <div>
              {successMessage && <p style={{ color: 'green', marginBottom: 8, fontWeight: 600 }} >{successMessage}</p>}
              {errorMessage && <p style={{ color: 'red', marginBottom: 8, fontWeight: 600 }}>{errorMessage}</p>}
            </div>
          </Grid>
          <Grid item md={5} xs={12} sm={12}>

            <div className='flex flex-wrap justify-center items-center text-center'>


              <img height={'90%'} width={'90%'} className='rounded-full mt-2 sm:m-auto xs:m-auto shadow-[inset_0px_5px_15px_-3px_rgba(0,_0,_0,_0.2)]' src={imgSrc} alt='Profile' />
              <div className='flex md:flex-col sm:flex-row gap-4 md:justify-start sm:justify-center xs:justify-center'>
                {profieImg > 0 && userHrAccess > 0 ? (

                  <Button
                    size='large'
                    variant='outlined'
                    color='error'
                    onClick={() => handleFileInputReset(userID)}
                    className='m-auto font-semibold mt-4'
                  >
                    Reset
                  </Button>
                ) : <div className='flex flex-wrap sm:flex-row gap-4 justify-center mt-4'>
                  <Typography variant='p' className='text-sm mb-2'>Allowed JPG, GIF or PNG,  Passport size photograph, with blue Background, and Max size of the file  800K</Typography>
                  <Button component='label' size='small' variant='contained' htmlFor='account-settings-upload-image'>
                    Upload New Photo
                    <input
                      hidden
                      type='file'
                      accept='image/png, image/jpeg'
                      onChange={handleFileInputChange}
                      id='account-settings-upload-image'
                    />
                  </Button>
                </div>}


              </div>


            </div>
          </Grid>
          <Grid item md={7} xs={12} sm={12}>
            <Box className="w-full md:p-6 sm:p-4 shadow-[inset_0px_5px_15px_-3px_rgba(0,_0,_0,_0.2)]  bg-slate-50 rounded-2xl">
              {/* About Section */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                  About
                </Typography>
              </Box>

              {[
                { icon: 'ri-user-line', label: 'Full Name', value: `${userFirstName} ${userLastName}` },
                { icon: 'ri-profile-line', label: 'Department', value: userDepartment },
                { icon: 'ri-flag-line', label: 'Designation', value: userDesignation },
                { icon: 'ri-emphasis-cn', label: 'User SAP ID', value: userName },
                { icon: 'ri-user-community-line', label: 'Gender', value: userGender },
              ].map((item, index) => (
                <Box key={index} className="flex items-center space-x-2 mb-2">
                  <IconButton size="small" className="text-facebook">
                    <i className={item.icon} />
                  </IconButton>
                  <Typography variant="body2" className="sentencecase">
                    <span className="font-semibold text-gray-700">{item.label}:</span> {item.value}
                  </Typography>
                </Box>
              ))}

              {/* Contacts Section */}
              <Box className="pt-6">
                <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                  Contacts
                </Typography>
              </Box>

              {[
                { icon: 'ri-phone-line', label: 'Contact', value: userMobile },
                { icon: 'ri-mail-line', label: 'Email', value: userEmail },
              ].map((item, index) => (
                <Box key={index} className="flex items-center space-x-2 mb-2">
                  <IconButton size="small" className="text-facebook">
                    <i className={item.icon} />
                  </IconButton>
                  <Typography variant="body2" className="sentencecase">
                    <span className="font-semibold text-gray-700">{item.label}:</span> {item.value}
                  </Typography>
                </Box>
              ))}

              {/* Action Button */}
              <Box className="flex mt-4 md:justify-end justify-center">
                <Button variant="contained" onClick={handleViewDetails}>
                  View Details
                </Button>
              </Box>
            </Box>

          </Grid>
        </Grid>


      </CardContent>

    </Card>



  )
}


export default ProfileDetails
