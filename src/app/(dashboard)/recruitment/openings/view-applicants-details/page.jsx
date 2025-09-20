'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

// MUI Imports
import Grid from '@mui/material/Grid'

import Loader from '@components/loder'

// Component Imports
import ApplicantDetails from '@/views/recruitment/openings/interview/ApplicantDetails'

const ViewApplicant = ({ params }) => {


  const applicantID = params?.applicantID;

  const [applicationDeteils, setJobApplicationDetails] = useState([]);
  const [jobID, setJobID] = useState(0);
  const [jobDeteils, setJobDeteils] = useState([]);
  const [interviewList, setInterviewList] = useState([]);
  const [interviewer, setInterviewer] = useState([])
  const [loading, setLoading] = useState(true)

  const getStatusValue = (status) => {
    switch (status) {
      case 0:
        return "Interview Sheduled"; // Status 0: Pending
      case 1:
        return "Pass"; // Status 1: Approved
      case 2:
        return "Selected"
      case 3:
        return "Fail"
      default:
        return "Unknown"; // Default case for other statuses
    }
  };



  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const tokenData = localStorage.getItem('tokenData')
        const parsedData = JSON.parse(tokenData);
        const username = parsedData.username;
        const response = await axios.post('/api/recruitment/job-application-details', { id: applicantID });

        setJobApplicationDetails(response.data[0]);
        setJobID(response.data[0].job_req_id);

      } catch (error) {
        console.error('Error fetching Job Applicant:', error);
      } finally {
        setLoading(false)
      }
    };

    fetchApplication();

  }, [applicantID]);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await axios.post('/api/recruitment/get-opening', { id: jobID }); // Adjust the API URL as needed
        const DataValue = response.data[0];

        setJobDeteils(DataValue);

      } catch (error) {
        console.error('Error fetching Job Applicaion:', error);
      } finally {
        setLoading(false)
      }
    };

    fetchJobDetails();

  }, [jobID]);

  useEffect(() => {
    const fetchInterviewList = async () => {
      try {
        const tokenData = localStorage.getItem('tokenData')
        const parsedData = JSON.parse(tokenData);
        const username = parsedData.username;
        const response = await axios.post('/api/recruitment/interview/candidate-interview-list', { applicant_id: applicantID });

        const mappedJobApplicntData = Array.isArray(response.data) ? response.data.map(item => ({
          interview_id: item.interview_id,
          interview_date_time: item.interview_date_time,
          interview_end: item.interview_end,
          duration: item.duration,
          interviewer: item.empFirstName + ' ' + item.empLastName,
          interview_status: getStatusValue(item.interview_status),
          round: item.round,
        })) : [];

        setInterviewList(mappedJobApplicntData);




      } catch (error) {
        console.error('Error fetching Job Applicant:', error);
      } finally {
        setLoading(false)
      }
    };

    fetchInterviewList();
  }, [applicantID]);


  useEffect(() => {
    // Fetch branch data from API

    const fetchInterviewer = async () => {

      try {
        const response = await axios.get('/api/user-list'); // Adjust the API URL as needed
        const interviewers = response.data;

        const formattedInterviewer = interviewers.map(int => ({
          key: int.id,
          label: int.firstname + ' ' + int.lastname,
          id: int.emp_sap_id

        }));

        setInterviewer(formattedInterviewer);

      } catch (error) {
        console.error('Error fetching Department list:', error);
      }
    };

    fetchInterviewer();

  }, []);

  if (loading) {
    return <Loader />
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <ApplicantDetails mode={params}
          applicationDeteils={applicationDeteils}
          jobDeteils={jobDeteils}
          jobID={jobID}
          interviewList={interviewList}
          interviewer={interviewer}

        />
      </Grid>
    </Grid>
  )
}

export default ViewApplicant
