'use client'

// React Imports
import { useEffect, useState } from 'react'


// Next Imports
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import axios from 'axios';

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'

import Button from '@mui/material/Button'

// Component Imports

//import Loader from '@components/loder';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import { Box } from '@mui/material';

import Logo from '@components/layout/shared/Logo'


const Login = () => {
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [info, setInfo] = useState({ username: "", password: "" });
  const [errormessage, setErrorMessage] = useState('');
  const [isLogin, setLogin] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alertMsg, setAlertMsg] = useState(null);

  // Vars

  // Hooks
  const router = useRouter();

  //console.log('Router object:', router);
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const handleInput = (e) => {
    setInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const navigate = () => {
    window.location.href = '/';

    //router.push('/'); // Use the router instance here
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await axios.post('/api/login', info);

      if (response.data.success) {
        const tokenJwt = response.data.tokenJwt;
        const tokenData = JSON.parse(response.data.tokenData);

        localStorage.setItem('tokenData', JSON.stringify(tokenData));
        localStorage.setItem('successmsg', '');

        if (tokenData.is_first_login > 0) {
          router.push('/set-password');
        } else {
          //router.push('/');
          console.log('hi');
          navigate();
        }
      } else {
        console.error('Login failed:', response.data.error);
      }
    } catch (error) {
      setAlertMsg(
        <Alert severity="error" color="primary" className="text-center bg-slate-100 flex items-center">
          <AlertTitle className="font-semibold text-lg text-red-700">Login Failed</AlertTitle>
        </Alert>
      );
      setTimeout(() => setAlertMsg(null), 3000);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div

      //from-primary to-purple-900 via-indigo-500
      // style={{
      //   backgroundImage: `url('../images/loginbg.png')`,
      //   backgroundSize: 'cover'
      // }}
      className='flex flex-col justify-center items-center min-bs-[100dvh] relative p-6 bg-gradient-to-tr from-orange-500 to-primary via-purple-800'
    >

      <Card className='flex flex-col sm:is-[450px] rounded-2xl shadow-[0px_4px_27px_10px_rgba(0,_0,_0,_0.4)]'>
        <CardContent className='p-6 sm:!p-12'>
          <h1 className='flex justify-center items-center text-primary'>HR-Saathi</h1>
          <Link href='/' className='flex justify-center items-center mbe-0'>
            <Logo />
          </Link>
          <Box className='py-5'>{alertMsg}</Box>

          {/* <div style={{ color: 'red', textAlign: 'center' }}> {errormessage} </div> */}
          <form autoComplete='off' onSubmit={handleLogin} className='flex flex-col gap-5'>
            <TextField
              autoFocus
              fullWidth
              required
              label='Employee ID'
              name='username'
              onChange={e => handleInput(e)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              required
              onChange={e => handleInput(e)}
              label='Password'
              id='outlined-adornment-password'
              name='password'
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
                ),

                style: { paddingRight: 0 }
              }}
              InputLabelProps={{ shrink: true }}
            />

            <Button fullWidth variant='contained' type='submit' className='bg-gradient-to-tr from-purple-900 to-primary'>
              Log In
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  )
}

export default Login
