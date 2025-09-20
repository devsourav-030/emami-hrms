'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';


export default function AnchorTemporaryDrawer({anchor,DrawerButtonText,DrawerContent,className,variant}) {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      Drawercomponent
    </Box>
  );

  return (
    <div>
    
        <React.Fragment key={anchor}>
          <Button variant={variant || 'contained'} className={className}  onClick={toggleDrawer(anchor, true)}>{DrawerButtonText}</Button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            
          >
            <Box className='pt-8 px-6'>{DrawerContent}</Box>
          </Drawer>
        </React.Fragment>
     
    </div>
  );
}
