import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import PlantBalasoreOrganisation from '@views/organisation-chart/OrganisationPlant'
import CorporateOfficeOrganisation from '@views/organisation-chart/OrganisationCorporate'


export default function LabTabs() {
    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    Organisation Chart
                                </Typography>
                            </Box>
                            <Box className='mt-5 mb-10 ml-5'>
                                <TabContext value={value}>
                                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                        <TabList onChange={handleChange} aria-label="lab API tabs example">
                                            <Tab label="Corporate Office" value="1" />
                                            <Tab label="Plant Balasore" value="2" />
                                        </TabList>
                                    </Box>
                                    <TabPanel value="1"><CorporateOfficeOrganisation /></TabPanel>
                                    <TabPanel value="2"><PlantBalasoreOrganisation /></TabPanel>
                                </TabContext>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>


            </CardContent>
        </Card>
    );
}
