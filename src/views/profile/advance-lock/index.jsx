'use client';

import React, { useState, useEffect } from 'react';
import {
  Alert,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Divider,
  TextField,
} from '@mui/material';
import Switch from '@mui/material/Switch';
import axios from 'axios';

const AdvanceLock = ({ userid }) => {

  const [advLockData, setAdvLockData] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [basicInputs, setBasicInputs] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  const fetchAdvanceData = async () => {
    try {
      const response = await axios.post('/api/hr/employee/get-employee', { userID: userid });
      if (Array.isArray(response.data)) {
        const data = response.data.map(item => ({
          id: item.id,
          basic: item.basic_salary || '',
          advance_amount: item.advance_amount || '',
          locked: item.advance_amount_lock === 'Y',
          hrAccess: item.hr_menu_access, // 0 or 1
          adminAccess: item.admin_menu_access, // 0 or 1
        }));
        setAdvLockData(data);
        //console.log('Advance Lock Data:', data);

        const basicMap = {};
        data.forEach(d => (basicMap[d.id] = d.basic));
        setBasicInputs(basicMap);
      } else {
        console.error('Unexpected API response format:', response.data);
        setAdvLockData([]);
      }
    } catch (error) {
      console.error('Error fetching advance data:', error);
      setAdvLockData([]);
    }
  };

  useEffect(() => {
    fetchAdvanceData();
  }, []);

  const handleBasicChange = (id, value) => {
    const basicVal = parseFloat(value) || 0;
    setBasicInputs(prev => ({ ...prev, [id]: value }));
    if (editingId === id) {
      setFormData(prev => ({
        ...prev,
        basic_salary: basicVal,
        advance_amount: prev.advance_amount_lock === 'Y' ? basicVal * 3 : 0,
      }));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.id);
    setFormData({
      id: row.id,
      basic_salary: parseFloat(row.basic) || 0,
      advance_amount: parseFloat(row.advance_amount) || 0,
      advance_amount_lock: row.locked ? 'Y' : 'N',
      hrAccess: row.hrAccess,
      adminAccess: row.adminAccess,
      hr_menu_access: row.hrAccess,
      admin_menu_access: row.adminAccess,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload = {
        employee_id: userid,
        id: formData.id,
        basic_salary: formData.basic_salary,
        advance_amount: formData.advance_amount,
        advance_amount_lock: formData.advance_amount_lock,
        hr_menu_access: formData.hrAccess,
        admin_menu_access: formData.adminAccess,
      };
     
      await axios.post('/api/hr/employee/common/advance-set/update-basic', payload);
      setSuccessMessage('Saved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      setEditingId(null);
      fetchAdvanceData();
    } catch (error) {
      console.error('Error saving data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLockToggle = async (id, event) => {
    setLoading(true);
    const checked = event.target.checked;
    const newLock = checked ? 'Y' : 'N';
    const basicVal = parseFloat(basicInputs[id]) || 0;

    if (editingId === id) {
      setFormData(prev => ({
        ...prev,
        advance_amount_lock: newLock,
        advance_amount: newLock === 'Y' ? basicVal * 3 : 0,
      }));
    }

    try {
      await axios.post('/api/hr/employee/common/advance-set/update-basic', { id, advance_amount_lock: newLock });
      fetchAdvanceData();
    } catch (error) {
      console.error('Error toggling lock:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccessToggle = async (id, event) => {
    setLoading(true);
    const checked = event.target.checked;
    const newAccess = checked ? 1 : 0; // 1 = access, 0 = no access
   
     if (editingId === id) {
      setFormData(prev => ({
        ...prev,
        //[type]: newAccess,
        hrAccess: newAccess,
      }));
    } else {
      try {
        await axios.post('/api/hr/employee/common/advance-set/update-basic', {
          id,
          hrAccess: newAccess,
        });
        fetchAdvanceData();
      } catch (error) {
        console.error('Error toggling HR access:', error);
      } finally {
        setLoading(false);
      }
    }
    setLoading(false);
  };
  const handleAdminAccessToggle = async (id, event) => {
    setLoading(true);
    const checked = event.target.checked;
    const newAdminAccess = checked ? 1 : 0;  

    if (editingId === id) {
      setFormData(prev => ({
        ...prev,
        adminAccess: newAdminAccess,
      }));
    } else {
      try {
        await axios.post('/api/hr/employee/common/advance-set/update-basic', { id, adminAccess: newAdminAccess });
        fetchAdvanceData();
      } catch (error) {
        console.error('Error toggling Admin access:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Box>
      <Typography variant="h5" className="font-bold mb-4">Advance Lock Settings</Typography>
      {successMessage && <Alert severity="success" className="mb-3">{successMessage}</Alert>}
      <Divider className="my-6" />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow className="bg-gradient-to-r from-primary to-purple-800">
              <TableCell className="text-white font-bold">Basic Salary</TableCell>
              <TableCell align='middle' className="text-white font-bold">Status</TableCell>
              <TableCell align='middle' className="text-white font-bold">HR Access</TableCell>
              <TableCell align='middle' className="text-white font-bold">Admin Access</TableCell>
              <TableCell className="text-white font-bold">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {advLockData.map(row => (
              <TableRow key={row.id}>
                <TableCell>
                  {editingId === row.id ? (
                    <TextField
                      size="small"
                      value={basicInputs[row.id]}
                      onChange={e => handleBasicChange(row.id, e.target.value)}
                    />
                  ) : (
                    row.basic
                  )}
                </TableCell>
                <TableCell>
                  <Switch
                    checked={editingId === row.id ? formData.advance_amount_lock === 'Y' : row.locked}
                    onChange={e => handleLockToggle(row.id, e)}
                    disabled={loading}
                  />
                  <p>{(editingId === row.id ? formData.advance_amount_lock : (row.locked ? 'Y' : 'N')) === 'Y' ? 'Locked' : 'Unlocked'}</p>
                </TableCell>
                <TableCell align='middle'>
                  <Switch
                    checked={editingId === row.id ? formData.hrAccess : row.hrAccess}
                    onChange={e => handleAccessToggle(row.id, e, 'hr_menu_access')}
                    //disabled={loading}
                  />
                  <p>{(editingId === row.id ? formData.hrAccess : row.hrAccess) == '1' ? 'Access' : 'No Access'}</p>
                </TableCell>
                <TableCell align='middle'>
                  <Switch
                    checked={editingId === row.id ? formData.adminAccess : row.adminAccess}
                    onChange={e => handleAdminAccessToggle(row.id, e)}
                    //disabled={loading}
                  />
                  <p>{(editingId === row.id ? formData.adminAccess : row.adminAccess) == '1' ? 'Access' : 'No Access'}</p>
                </TableCell >
                <TableCell align='middle'>
                  {editingId === row.id ? (
                    <>
                      <Button onClick={handleSave}>Save</Button>
                      <Button onClick={() => setEditingId(null)} disabled={loading}>Cancel</Button>
                    </>
                  ) : (
                    <Button onClick={() => handleEdit(row)}>Edit</Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdvanceLock;
