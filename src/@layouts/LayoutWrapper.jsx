'use client'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Loader from '../components/loder';

const LayoutWrapper = ({ verticalLayout }) => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const tokenData = localStorage.getItem('tokenData');
    if (tokenData && tokenData !== "[object Object]") {
      try {
        const parsedTokenData = JSON.parse(tokenData);
        if (parsedTokenData.is_first_login > 0) {
          router.push('/set-password');
        } else {
          setLoading(false);
        }
      } catch (error) {
        // console.error("Failed to parse token data:", error);
        router.push('/login');
      }
    } else {
      // console.log("Token data is not available or is invalid.");
      router.push('/login');
    }

  }, [])

  if (loading) {
    return <Loader />; // You can customize this loading indicator
  }
  // Return the layout based on the layout context
  return <div className='flex flex-col flex-auto'>{verticalLayout}</div>
}

export default LayoutWrapper
