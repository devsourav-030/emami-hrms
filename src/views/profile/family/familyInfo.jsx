'use client';

import { useState, useEffect, useContext } from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box, Button, IconButton,  } from '@mui/material';
import Drawer from '@/components/drawer/drawer';
import FamilyForm from '@/views/profile/family/addFamilyForm';
import dayjs from 'dayjs';
import axios from 'axios';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';

import ViewFamily from '@/components/controller/profile/family/familyDetails';

import { FamilyContext } from '@components/controller/profile/family/familyTab.jsx'




const FamilyInfoTable = ({ userID, familyData, setFamilyData, editAccess }) => {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState('');
  const [success, setSuccess] = useState('');

  const [selectedMember, setSelectedMember] = useState({ fid: '', activeStatus: '' });

  // Use Context API
  const { fetchFamilyList } = useContext(FamilyContext)


  // const handleDelete = async () => {
  //   try {
  //     const tokenData = localStorage.getItem('tokenData');
  //     const token = JSON.parse(tokenData);


  //     console.log(id)
  //     const response = await axios.post('/api/hr/employee/family/delete', { id });
  //     console.log(response.status)
  //     if (response.status === 200) {

  //       setSuccess(response.data.message);
  //       //setFamilyData(prevData => prevData.filter(family => family.fid));
  //       setTimeout(() => setSuccess(''), 5000);

  //       fetchFamilyList(userID);
  //       console.log(fetchFamilyList({ user }));
  //       // window.location.reload()
  //       //router.push('/my-profile')
  //     }
  //   } catch (error) {
  //     console.error('Deletion Failed', error);
  //   } finally {
  //     setOpen(false);
  //   }
  // };

  const handleDeactive = async () => {
    try {
      const { fid, activeStatus } = selectedMember;
      const newIsActive = activeStatus == '1' ? '0' : '1';

      const response = await axios.post('/api/hr/employee/family/deactive', { id: fid, is_active: newIsActive });

      if (response.status === 200) {
        setSuccess(response.data.message);
        setTimeout(() => setSuccess(''), 5000);
        fetchFamilyList(userID);
        setOpen(false);
      }
    } catch (error) {
      console.error('Deactivation Failed', error);
      setSuccess('Deactivation failed.');
    } finally {
      setOpen(false);
    }
  };


  const handleClickOpen = (fid, activeStatus) => {
    setOpen(true);
    setId(fid);
    setSelectedMember({ fid, activeStatus });
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography component="h4" sx={{ fontWeight: 'bold', pb: 2, fontSize: '1.25rem', color: 'primary.main' }}>
          Family Information
        </Typography>
        <Drawer anchor="right" variant="contained" DrawerButtonText="Add Family Member" DrawerContent={<FamilyForm userID={userID} />} />
      </Box>
      {success && (
        <Typography sx={{ color: 'red', mb: 2 }} className='text-center font-semibold my-2'>{success}</Typography>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>Sl No.</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Relation</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Family Member Name</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Family Member DOB</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Active</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Action</TableCell>


              {/* <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Actions</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(familyData) &&
              familyData.map((family, index) => (
                <TableRow key={family.fid} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell align="center">{family.relation_name}</TableCell>
                  <TableCell align="center">{family.family_name}</TableCell>
                  <TableCell align="center">{dayjs(family.family_dob).format('DD-MM-YYYY')}</TableCell>
                  <TableCell align="center">
                    {/* {family.is_active ? family.is_active == '1' ? "Active" : "In Active" : 'NA'} */}
                    <IconButton onClick={() => handleClickOpen(family.fid, family.is_active)} className="ml-3">
                      {/* <i className="ri-delete-bin-line text-lg mr-2" /> */}
                      {family.is_active == '1' ? (
                        <i className='ri-checkbox-circle-fill text-green-500' />
                      ) : (
                        <i className='ri-close-circle-fill text-red-600' />
                      )}

                    </IconButton>
                    </TableCell>

                  <TableCell className="flex justify-center">
                    <Drawer anchor="right" variant="contained" DrawerButtonText="Edit" DrawerContent={<ViewFamily fid={family.fid} />} />
                    
                   
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog open={open} onClose={handleClose} aria-labelledby="responsive-dialog-title" slotProps={{ backdrop: { style: { backgroundColor: '#00000020' } } }}>
        <DialogTitle id="responsive-dialog-title">Are you sure you want to deactive this family member?</DialogTitle>
        <DialogActions>
          <Button variant="contained" color="secondary" onClick={handleDeactive}>Yes</Button>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FamilyInfoTable;
