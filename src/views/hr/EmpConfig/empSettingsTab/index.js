'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';

// checkButton
const CheckboxIconButton = (
    <IconButton size='small' className='text-green-900'>
        <i className="ri-checkbox-circle-fill" />
    </IconButton>
)
// closeButton
const CloseIconButton = (
    <IconButton size='small' className='text-red-700'>
        <i className="ri-close-circle-fill" />
    </IconButton>
)

// Form with Checkboxes object
const FormWithCheckboxes = ({ checkedFields, setCheckedFields, handleSubmitForm, handleChangeBack }) => {
    const handleCheckboxChange = (field) => {
        setCheckedFields((prev) => ({
            ...prev,
            [field]: !prev[field] // Toggle the checkbox state
        }));
    };

    return (
        <Card>
            <CardContent className='mbe-5'>
                <Grid container spacing={2}>
                    {/* Left Column */}
                    <Grid item xs={6} md={6} sm={12} className='lg:p-4 md:p-4 sm:p-0'>
                        <Typography variant="h5" className='text-left font-semibold text-base'>Permission Fields</Typography>
                        <Divider className='my-2' />
                        {['Employee Documents', 'Employee Leaves', 'Employee Holidays', 'Salary Details', 'Personal Details', 'Contact Details'].map((field, index) => (
                            <Grid container alignItems="center" spacing={1} key={index}>
                                <Grid item xs>
                                    <Typography variant="body1">{field}</Typography>
                                </Grid>
                                <Grid item>
                                    <Checkbox
                                        checked={!!checkedFields[field]} // Reflect checkbox state
                                        onChange={() => handleCheckboxChange(field)}
                                    />
                                </Grid>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Right Column */}
                    <Grid item xs={6} md={6} sm={12} className='lg:p-4 md:p-4 sm:p-0'>
                        <Typography variant="h5" className='text-left font-semibold text-base mb-2'>Permission Fields</Typography>
                        <Divider className='my-2' />
                        {[
                            'Employee Skills', 'Employee Job History', 'Experience Details', 'Education Details',
                            'Training & Certification Details', 'Medical Claims'
                        ].map((field, index) => (
                            <Grid container alignItems="center" spacing={1} key={index}>
                                <Grid item xs>
                                    <Typography variant="body1">{field}</Typography>
                                </Grid>
                                <Grid item>
                                    <Checkbox
                                        checked={!!checkedFields[field]} // Reflect checkbox state
                                        onChange={() => handleCheckboxChange(field)}
                                    />
                                </Grid>
                            </Grid>
                        ))}
                    </Grid>

                    <Grid item xs={12} className='flex justify-end'>
                        <Button variant='contained' type='submit' className='mt-4 me-2' onClick={handleSubmitForm}>
                            Submit Form
                        </Button>
                        <Button variant='outlined' className='mt-4' onClick={handleChangeBack}>
                            Back
                        </Button>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

const EmpSettingDetails = () => {
    const [changeBack, setChangeBack] = useState(false);
    const [ChangePermission, setChangePermission] = useState(false);
    const [checkedFields, setCheckedFields] = useState({});

    const handleChangePermission = () => {
        setChangePermission(true);
        setChangeBack(false);
    };

    const handleChangeBack = () => {
        setChangeBack(false);
        setChangePermission(false);
    };

    const handleSubmitForm = () => {
        setChangePermission(false);
    };

    return (
        <div className='flex flex-col min-bs-[60dvh] relative px-0'>
            {!ChangePermission && !changeBack ? (
                <>
                    <div>
                        <Box className='flex justify-between items-middle'>
                            <Typography variant="h3" className='text-left font-semibold text-xl '>Employee Permission Tab</Typography>
                            <Button variant='contained' type='submit' onClick={handleChangePermission}>
                                Change Permission
                            </Button>
                        </Box>

                        <Divider className='my-4' />
                    </div>
                    <Grid container spacing={6}>
                        <Grid item xs={6} md={6} sm={12} className='flex justify-around'>
                            <Card sx={{ width: "100%" }} className=''>
                                <CardContent className='mbe-5'>


                                    <Typography variant="h5" className='text-left font-semibold text-base '>Permission Fields</Typography>
                                    <Divider className='my-2' />
                                    {['Employee Documents', 'Employee Leaves', 'Employee Holidays', 'Salary Details', 'Personal Details', 'Contact Details'].map((field, index) => (
                                        <Grid container alignItems="center" spacing={1} key={index}>
                                            <Grid item xs>
                                                <Typography variant="body1">{field}</Typography>
                                            </Grid>
                                            <Grid item>
                                                {checkedFields[field] ? CheckboxIconButton : CloseIconButton}
                                            </Grid>
                                        </Grid>
                                    ))}

                                </CardContent>
                            </Card>
                            <Divider orientation="vertical" variant="end" flexItem className='xl:flex md:flex sm:hidden ps-6' />
                        </Grid>

                        <Grid item xs={6} md={6} sm={12}>
                            <Card>
                                <CardContent>

                                    <Typography variant="h5" className='text-left font-semibold text-base'>Permission Fields</Typography>
                                    <Divider className='my-2' />
                                    {[
                                        'Employee Skills', 'Employee Job History', 'Experience Details', 'Education Details',
                                        'Training & Certification Details', 'Medical Claims'
                                    ].map((field, index) => (
                                        <Grid container alignItems="center" spacing={1} key={index}>
                                            <Grid item xs>
                                                <Typography variant="body1">{field}</Typography>
                                            </Grid>
                                            <Grid item>
                                                {checkedFields[field] ? CheckboxIconButton : CloseIconButton}
                                            </Grid>
                                        </Grid>
                                    ))}



                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </>


            ) : (
                <FormWithCheckboxes
                    checkedFields={checkedFields}
                    setCheckedFields={setCheckedFields}
                    handleSubmitForm={handleSubmitForm}
                    handleChangeBack={handleChangeBack}
                />
            )}
        </div>
    );
};

export default EmpSettingDetails;
