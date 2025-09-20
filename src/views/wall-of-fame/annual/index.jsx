import React, { useEffect, useState } from "react";
import EmployeeCard from "@components/card/EmployeeCardAnnual";
import { Box } from '@mui/material';
import Logo from '@components/layout/shared/Logo';
import axios from 'axios';


const PlantSection = ({ eventTitle, eventData , awardFreq }) => (
  
  <Box className="mb-8 text-center">
    <h2 className="text-2xl font-bold bg-gradient-to-b from-primary to-purple-900 block px-4 py-2 shadow-md capitalize text-white">
      {eventTitle}
    </h2>
    <Box className="flex flex-wrap justify-center mt-2">
      {eventData.map((employee, index) => (
        <Box
          key={employee.employee_id || index}
          className="transform transition-transform hover:scale-105 ease-in-out my-3 mx-2"
          sx={{ width: { xs: '100%', sm: '46%', md: '24%', lg: '20%' } }}
        >
          <EmployeeCard
            role={employee.first_heading}
            name={employee.full_name ? employee.full_name : employee.last_heading}
            designation={ employee.job_title }
            image={employee.uploded_img ? `/uploads/wall-of-fame/${awardFreq}/${employee.uploded_img}`
              : employee.full_name ? employee.profile_picture
                ? `/upload/profile-image/${employee.profile_picture}`
                  : '/images/avatars/1.png' 
                : '/upload/wall-of-fame/annual.png'
              }
          
          />
        </Box>
      ))}
    </Box>
  </Box>
);



const AnnualWallOfFame = ({ title, data , eventfreq }) => {
  //const [eventTitle, seteventTitle] = useState(title);
  const [loading, setLoading] = useState(false);

  return (
    <Box
      className='bg-white py-12 px-6 rounded-lg shadow-[inset_0px_2px_4px_0px_rgba(0,_0,_0,_0.3)]'
      sx={{
        backgroundImage: 'url(/images/logos/bg-2.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        position: 'relative',
      }}
    >
      <Box className='lg:flex md:flex lg:justify-center md:justify-center mb-5 sm:hidden xs:hidden'>
        <Box className='lg:flex md:flex sm:hidden xs:hidden items-center min-bs-[24px] justify-center bg-white w-3/4 px-8 py-2 lg:rounded-full md:rounded-full sm:rounded-none xs:rounded-none ' sx={{ height: '200px' }}>
          <img src='/images/logos/emami-award.png' alt="Award" height='90%' className="lg:mx-3 md:mx-3 sm:mx-auto" />
          <Logo logoHeight='150' />
          <img src='/images/logos/emami-award.png' alt="Award" height='90%' className="mx-3" />
        </Box>
      </Box>
      {/* <Box className="lg:hidden md:hidden sm:block sm:mx-auto items-center min-bs-[24px] justify-center bg-white rounded-full w-3/4 px-8 py-2" sx={{ height: '200px' }}>
        <Logo logoHeight='150' />
      </Box> */}
      <Box className="block mx-auto mt-4 bg-white pb-6">
        <PlantSection eventTitle={title} eventData={data} awardFreq={eventfreq} />
        {/* <PlantSection title="Board Plant" data={employees.boardPlant} /> */}
        <p className="text-lg font-bold text-center mt-8 text-primary">
          “WE CAN, WE WILL,{" "}
          <span className="text-orange-600 font-extrabold">WE ARE ONE TEAM</span> ”
        </p>
      </Box>
    </Box>
  );
};

export default AnnualWallOfFame;
