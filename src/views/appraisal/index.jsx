import { useState } from 'react';

import Link from 'next/link';

import { Box, Button, Typography, Card, CardContent, useMediaQuery, Divider } from '@mui/material';

import AppraisalCard from '@/views/appraisal/appraisalCard';
import AppraisalTable from '@/views/appraisal/appraisalTable';
import AppraisalLetter from '@/views/appraisal/appraisalLetterTable';
import PreviousAppraisalTable from '@/views/appraisal/previousAppraisalTable';



const pmsPage = ({ rows, previousData, appraisalLetters }) => {
    console.log('previousData index', rows)
    const [loading, setLoading] = useState(false);

    if (loading) {
        return <Loader />;
    }

    const isExtraSmallScreen = useMediaQuery('(max-width:575px)') //Mobile 
    const isSmallScreen = useMediaQuery('(max-width:960px)') // Tablet
    const isMediumScreen = useMediaQuery('(max-width:1366px)') // Desktop
    const isLargeScreen = useMediaQuery('(max-width:1660px)') // Large Desktop

    return (
        <div className='bg-gradient-to-br from-slate-50 to-gray-100  p-6 shadow-[5px_5px_10px_0px_rgba(0,_0,_0,_0.1)] rounded-2xl'>
            <Box className='flex flex-wrap justify-between items-center mb-4'>
                <Typography className='text-primary font-semibold text-xl mb-4'>Appraisal DashBoard</Typography>
                {rows.length === 0 && (
                    <Link href="/appraisal/add" className='float-right'>
                        <Button variant='contained'>
                            <i className="ri-article-line me-2" /> Current Appraisal Form
                        </Button>
                    </Link>
                )}
            </Box>
            <Divider sx={{ mb: 2 }} />
            {/* <Box className='mx-4 mb-4'>
                <AppraisalTable rows={rows} mb-4 tableHeader='Current Appraisal List' />
            </Box> */}
            <Box className='flex flex-wrap justify-between items-center mb-4 py-4'>


                <Box sx={{ width: isExtraSmallScreen ? '100%' : isSmallScreen ? '100%' : isMediumScreen ? '45%' : isLargeScreen ? '45%' : '45%', }} className='mb-4 sm:mb-4 md:mb-6 lg:mb-8'>
                    <AppraisalCard row={rows} mb-4 tableHeader='Current Year Appraisal Details' />
                </Box>
                <Box sx={{ width: isExtraSmallScreen ? '100%' : isSmallScreen ? '46%' : isMediumScreen ? '45%' : isLargeScreen ? '45%' : '45%', }} className='mb-4 sm:mb-2 md:mb-6 lg:mb-8'>
                    <Typography variant='h5' fontWeight='bold' gutterBottom className='text-primary'>
                        Previous Appraisal Letters </Typography>
                    <PreviousAppraisalTable rows={previousData} mb-4 />
                </Box>
                {/* <Box sx={{ width: isExtraSmallScreen ? '100%' : isSmallScreen ? '46%' : isMediumScreen ? '32%' : isLargeScreen ? '30%' : '30%', }} className='mb-4 sm:mb-2 md:mb-6 lg:mb-8'>
                    <Typography variant='h5' fontWeight='bold' gutterBottom className='text-primary'>
                        Previous Appraisal Letters </Typography>
                    <AppraisalLetter appraisalLetters={appraisalLetters} tableHeader='Previous Appraisal Letters' />
                </Box> */}
            </Box>


        </div>
    );
};

export default pmsPage;
