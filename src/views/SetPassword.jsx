'use client'
import { useEffect, useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import axios from 'axios'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Tooltip from '@mui/material/Tooltip';

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'
import Loader from '../components/loder'


const HelperTooltip = ({ tooltipContent }) => {
  return (
    <Tooltip title={tooltipContent} placement="right-start">
      <i className="ri-question-fill bg-blue-800 text-lg mx-1" />
    </Tooltip>
  )

}


const SetPassword = () => {
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isNewPasswordShown, setIsNewPasswordShown] = useState(false)
  const [isConfPasswordShown, setIsConfPasswordShown] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  // Vars

  // Hooks
  const router = useRouter()
  const handleClickNewShowPassword = () => setIsNewPasswordShown(show => !show)
  const handleClickConfShowPassword = () => setIsConfPasswordShown(show => !show)

  const validatePassword = password => {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,12}$/

    return passwordRegex.test(password)
  }
  const handleLogin = async e => {

    e.preventDefault()
    if (validatePassword(newPassword) === false) {
      setErrorMessage(
        'New password must be 8-12 characters long, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.'
      )
      return
    }
    // Basic validation
    if (newPassword !== confirmPassword) {
      setErrorMessage('Confirm password and confirm password do not match!')
      return
    }
    setLoading(true)
    setErrorMessage('') // Clear previous error message
    setSuccessMessage('') // Clear previous error message
    try {
      const tokenData = localStorage.getItem('tokenData')
      const parsedData = JSON.parse(tokenData)
      const { id, username } = parsedData // Extract `id` from parsed data

      const response = await axios.post('/api/set-password', {
        newPassword,
        id,
        username
      })
      if (response.status === 200) {
        parsedData.is_first_login = 0

        localStorage.setItem('tokenData', JSON.stringify(parsedData))
        setSuccessMessage(response.message)
        setErrorMessage('')
        router.push('/')
      } else {
        setErrorMessage('Something went wrong! Please try again.')
      }
    } catch (error) {
      console.log(error)
      setErrorMessage('500 SERVER ERRER')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader /> // You can customize this loading indicator
  }

  return (
    <div className='flex flex-col justify-center items-center min-bs-[100dvh] relative p-6 bg-slate-100'>
      <Card className='flex flex-col sm:is-[450px]'>
        <CardContent className='p-6 sm:!p-12'>
          <Link href='/' className='flex justify-center items-center mbe-2'>
            <Logo />
          </Link>
          <Box className='flex justify-center'>
            <Typography variant='h4' className='text-center mb-1 font-semibold text-purple-800'>
              Set New Password
            </Typography>
            <HelperTooltip tooltipContent='New password must be 8-12 characters long, include 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.' />
          </Box>
          <div className='flex flex-col gap-5'>
            <div style={{ color: 'red', textAlign: 'center' }}> {errorMessage} </div>
            <div style={{ color: 'green', textAlign: 'center' }}> {successMessage} </div>

            <form autoComplete='off' onSubmit={handleLogin} className='flex flex-col gap-5'>
              <TextField
                fullWidth
                required
                label='New Password'
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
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
                required
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                label='Re Type New Password'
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
              <Button fullWidth variant='contained' type='submit'>
                Set New Password
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SetPassword
