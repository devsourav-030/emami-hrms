import React, { useState } from 'react';

import { Pagination, Grid, TextField, Select, MenuItem, InputLabel, FormControl, Box, Typography, Divider, Card, CardContent, } from '@mui/material';

import JobCard from './JobCard';  // Import your JobCard component


const JobListingPage = ({ mode }) => {
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');  // State to track search input
    const [filterLocation, setFilterLocation] = useState('All');
    const [filterTitle, setFilterTitle] = useState('All'); // State for filtering by title
    const jobsPerPage = 6;

    // Extract unique locations dynamically from job data
    const uniqueLocations = ['All', ...new Set(mode.map((job) => job.location))];

    // Extract unique titles dynamically from job data
    const uniqueTitles = ['All', ...new Set(mode.map((job) => job.job_title))];

    // Search and Filter logic
    const filteredJobs = mode
        .filter((job) =>
            job.job_title.toLowerCase().includes(searchTerm.toLowerCase()) || job.category.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter((job) => (filterLocation === 'All' ? true : job.category === filterLocation))
        .filter((job) => (filterTitle === 'All' ? true : job.job_title === filterTitle));

    // Pagination Logic
    const indexOfLastJob = page * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

    const handleChange = (event, value) => {
        setPage(value);
    };

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);  // Update search term when typing
        setPage(1);  // Reset to the first page when searching
    };

    // Separate functions to handle location and title filtering
    const handleLocationChange = (event) => {
        setFilterLocation(event.target.value);
        setPage(1);  // Reset to the first page when filtering
    };

    const handleTitleChange = (event) => {
        setFilterTitle(event.target.value);
        setPage(1);  // Reset to the first page when filtering
    };

    return (
        <>
            <Card className='m-10 p-5'>
                <CardContent>
                    <Box>
                        <div className='md:flex justify-between align-middle sm:block'>
                            <Typography variant='h3' color='primary' className='mt-3 mb-4 font-semibold' >Our Jobs</Typography>
                            <Box sx={{ width: "100%", maxWidth: 700 }} className='flex justify-end'>
                                {/* Search Input */}
                                <TextField
                                    label="Search Jobs"
                                    variant="outlined"
                                    value={searchTerm}
                                    onChange={handleSearch}
                                    fullWidth
                                    style={{ marginBottom: '16px' }}
                                    className='me-2'
                                />

                                {/* Filter by Job Title */}
                                <FormControl fullWidth variant="outlined" style={{ marginBottom: '16px' }} className='me-2'>
                                    <InputLabel>Filter by Job Title</InputLabel>
                                    <Select value={filterTitle} onChange={handleTitleChange} label="Filter by Job Title">
                                        {uniqueTitles.map((title) => (
                                            <MenuItem key={title} value={title}>
                                                {title}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                {/* Filter by Location */}
                                {/*  <FormControl fullWidth variant="outlined" style={{ marginBottom: '16px' }}>
                                    <InputLabel>Filter by Location</InputLabel>
                                    <Select value={filterLocation} onChange={handleLocationChange} label="Filter by Location">
                                        {uniqueLocations.map((location) => (
                                            <MenuItem key={location} value={location}>
                                                {location}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl> */}
                            </Box>
                        </div >
                        <Divider variant='center' className='mt-1 mb-8' />
                        {/* Job Cards */}
                        <Grid container spacing={6}>
                            {currentJobs.length > 0 ? (
                                currentJobs.map((job) => (
                                    <Grid item xs={12} sm={6} key={job.id}>
                                        <JobCard job={job} />
                                    </Grid>
                                ))
                            ) : (
                                <p className='m-5'>No jobs found</p>  // Message if no jobs match the search/filter
                            )}
                        </Grid>

                        {/* Pagination */}
                        <Pagination
                            count={Math.ceil(filteredJobs.length / jobsPerPage)}
                            page={page}
                            onChange={handleChange}
                            style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}
                        />
                    </Box>
                </CardContent>
            </Card>
        </>
    );
};

export default JobListingPage;
