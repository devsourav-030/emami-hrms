'use client'
import React, { useState, createContext, useContext } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

export const DrawerContext = createContext();

export default function AnchorTemporaryDrawer({ anchor, DrawerButtonText, DrawerContent, className, variant }) {
  const [state, setState] = useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => {
    setState((prevState) => ({
      ...prevState,
      [anchor]: open,
    }));
  };

  return (
    <DrawerContext.Provider value={{ toggleDrawer }}> 
      <React.Fragment key={anchor}>
        <Button variant={variant || 'contained'} className={className} onClick={() => toggleDrawer(anchor, true)}>
          {DrawerButtonText}
        </Button>
        <Drawer anchor={anchor} open={state[anchor]} onClose={() => toggleDrawer(anchor, false)}>
          <Box className='pt-8 px-6'>{DrawerContent}</Box>
        </Drawer>
      </React.Fragment>
    </DrawerContext.Provider>
  );
}
