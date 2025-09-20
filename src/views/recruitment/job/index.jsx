import React, { useState } from 'react';
import { Pagination, Grid, TextField, Select, MenuItem, InputLabel, FormControl, Box, Typography, Divider, Card, CardContent, } from '@mui/material';
import JobCard from './JobCard';  // Import your JobCard component

const jobs = [
    { id: 1, title: 'Frontend Developer', location: 'New York', description: 'Looking for a React developer with experience in building web applications.' },
    { id: 2, title: 'Backend Developer', location: 'San Francisco', description: 'Seeking a skilled Node.js developer for building scalable backend systems.' },
    { id: 3, title: 'Full Stack Developer', location: 'Austin', description: 'Expert in both frontend and backend development with React and Node.js.' },
    { id: 4, title: 'UI/UX Designer', location: 'Los Angeles', description: 'Talented UI/UX designer needed to create user-friendly interfaces for web and mobile apps.' },
    { id: 5, title: 'Project Manager', location: 'Chicago', description: 'Experienced project manager with strong leadership skills to manage software projects.' },
    { id: 6, title: 'DevOps Engineer', location: 'Boston', description: 'Looking for a DevOps engineer to manage cloud infrastructure and CI/CD pipelines.' },
    { id: 7, title: 'Data Scientist', location: 'Seattle', description: 'Data scientist with expertise in machine learning, data analysis, and Python.' },
    { id: 8, title: 'Mobile App Developer', location: 'Houston', description: 'Skilled mobile app developer needed with experience in Android and iOS app development.' },
    { id: 9, title: 'Cybersecurity Analyst', location: 'Denver', description: 'Cybersecurity analyst with experience in threat detection, prevention, and response.' },
    { id: 10, title: 'IT Support Specialist', location: 'Phoenix', description: 'Provide technical support to clients, troubleshoot hardware and software issues.' },
    { id: 11, title: 'Marketing Manager', location: 'Miami', description: 'Marketing manager with expertise in digital marketing and social media campaigns.' },
    { id: 12, title: 'Network Engineer', location: 'Philadelphia', description: 'Network engineer to design, implement, and maintain corporate network infrastructure.' },
    { id: 13, title: 'QA Engineer', location: 'Dallas', description: 'QA engineer needed to test software applications and ensure high-quality product releases.' },
    { id: 14, title: 'Database Administrator', location: 'San Diego', description: 'Seeking a database administrator to manage and optimize database systems.' },
    { id: 15, title: 'Content Writer', location: 'Atlanta', description: 'Creative content writer needed for blog posts, articles, and website content creation.' }
];

const JobListingPage = () => {
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');  // State to track search input
    const [filterLocation, setFilterLocation] = useState('All');
    const [filterTitle, setFilterTitle] = useState('All'); // State for filtering by title
    const jobsPerPage = 6;

    // Extract unique locations dynamically from job data
    const uniqueLocations = ['All', ...new Set(jobs.map((job) => job.location))];

    // Extract unique titles dynamically from job data
    const uniqueTitles = ['All', ...new Set(jobs.map((job) => job.title))];

    // Search and Filter logic
    const filteredJobs = jobs
        .filter((job) =>
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) || job.location.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter((job) => (filterLocation === 'All' ? true : job.location === filterLocation))
        .filter((job) => (filterTitle === 'All' ? true : job.title === filterTitle));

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
                                <FormControl fullWidth variant="outlined" style={{ marginBottom: '16px' }}>
                                    <InputLabel>Filter by Location</InputLabel>
                                    <Select value={filterLocation} onChange={handleLocationChange} label="Filter by Location">
                                        {uniqueLocations.map((location) => (
                                            <MenuItem key={location} value={location}>
                                                {location}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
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
