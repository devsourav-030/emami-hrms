'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useRouter } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Tooltip from '@mui/material/Tooltip';


// Axios Import
import axios from 'axios'

const HelperTooltip = ({ tooltipContent }) => {
  return (
    <Tooltip title={tooltipContent} placement="right-start">
      <i className="ri-question-fill bg-blue-800 text-xl mx-1" />
    </Tooltip>
  )

}

const ChangePassword = ({ userid }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isNewPasswordShown, setIsNewPasswordShown] = useState(false)
  const [isConfPasswordShown, setIsConfPasswordShown] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [username, setUserName] = useState(userid)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [userHrAccess, setUserHrAccess] = useState('');

  // Router Hook
  const router = useRouter()

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)
  const handleClickNewShowPassword = () => setIsNewPasswordShown(show => !show)
  const handleClickConfShowPassword = () => setIsConfPasswordShown(show => !show)

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,12}$/

    return passwordRegex.test(password)
  }

  useEffect(() => {
    const tokenData = localStorage.getItem('tokenData');
    const parsedData = JSON.parse(tokenData);
    //console.log('Parsed Data:', parsedData);
    const menuAccess = parsedData.userHRMenuAccess;
    //console.log('menuAccess:', menuAccess);
    setUserHrAccess(menuAccess);
    //console.log('User HR Access:', userHrAccess);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validatePassword(newPassword) === false) {
      setErrorMessage('New password must be 8-12 characters long, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.')

      return
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Confirm password and confirm password do not match!')

      return
    }

    setLoading(true)
    setErrorMessage('') // Clear previous error message
    setSuccessMessage('') // Clear previous error message


    try {
      // const tokenData = localStorage.getItem('tokenData');
      // const parsedData = JSON.parse(tokenData);
      // const { id, username } = parsedData;
      //  console.log(newPassword, username)
      // return
      // const response = await axios.post("/api/change-password", {
      //   currentPassword,
      //   newPassword,
      //   username
      // })

      const apiurl = !userHrAccess ? '/api/change-password' : '/api/reset-password';

      const response = await axios.post(apiurl, {
        currentPassword,
        newPassword,
        username
      });

      if (response.status === 200) {
        // On success, navigate to the profile page

        setErrorMessage('');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setSuccessMessage(!userHrAccess ? 'New Password Update Successfully' : 'Password Reset Successfully');
        setTimeout(() => {
          setSuccessMessage('');
        }, 5000);

      } else {
        setErrorMessage('Something went wrong! Please try again.')
      }
    } catch (error) {
      setErrorMessage(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex flex-col min-bs-[60dvh] relative px-8 ml-8'>
      <Card className='flex flex-col sm:is-[450px] rounded-xl'>
        <CardContent className='p-6 sm:!p-12'>
          <Box className='flex justify-center'>
            <Typography variant="h4" className='text-center mb-4 font-semibold text-purple-800'>{!userHrAccess ? 'Change' : 'Reset'} Password</Typography>
            <HelperTooltip tooltipContent='New password must be 8-12 characters long, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.' />
           
          </Box>
          <Box>
          {errorMessage && (
              <Typography variant="body2" color="error" className="font-semibold text-lg text-center mb-4">
                {errorMessage}
              </Typography>
            )}
            {successMessage && (
              <Typography variant="body2" color="success" className="font-semibold text-lg text-center mb-4">
                {successMessage}
              </Typography>
            )}
          </Box>

          <div className='flex flex-col gap-5'>

            <form noValidate autoComplete='off' onSubmit={handleSubmit} className='flex flex-col gap-5'>
              {!userHrAccess &&
                (
                  <TextField
                    fullWidth
                    label='Current Password'
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}

                    type={isPasswordShown ? 'text' : 'password'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton
                            size='small'
                            edge='end'
                            onClick={handleClickShowPassword}
                            onMouseDown={e => e.preventDefault()}
                          >
                            <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              <TextField
                fullWidth
                label='New Password'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}

                type={isNewPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={handleClickNewShowPassword}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isNewPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              <TextField
                fullWidth
                label='Confirm Password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}

                type={isConfPasswordShown ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        size='small'
                        edge='end'
                        onClick={handleClickConfShowPassword}
                        onMouseDown={e => e.preventDefault()}
                      >
                        <i className={isConfPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              <Grid container spacing={4}>
                <Grid item xs={12} className='flex gap-2 flex-wrap justify-end'>
                  <Button
                    variant='contained'
                    type='submit'
                    disabled={loading}
                    startIcon={loading ? <CircularProgress size={18} /> : null}
                  >
                    {!userHrAccess ? 'Submit New Password' : 'Reset Password'}
                  </Button>
                  <Button variant='outlined'>
                    <Link href="/my-profile">Cancel</Link>
                  </Button>
                </Grid>
              </Grid>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ChangePassword
