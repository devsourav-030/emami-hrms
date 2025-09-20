'use client'
import React from 'react';

//import WallofFame from '@/views/hr/wall-of-fame/monthlywall';
import GetWallData from '@/components/controller/wall-of-fame/getWallData';


const wallofFameHr = () => {
  return (   
      // <WallofFame eventfreq='3' />
      <GetWallData eventfreq='3' hrAccess='1' />
  
  );
};

export default wallofFameHr;