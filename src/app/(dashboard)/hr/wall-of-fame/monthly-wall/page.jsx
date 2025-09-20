'use client'
import React from 'react';

import WallofFame from '@/components/controller/wall-of-fame/getWallData';


const wallofFameHr = () => {
  return (   
      <WallofFame eventfreq='1' hrAccess='1' />
  
  );
};

export default wallofFameHr;