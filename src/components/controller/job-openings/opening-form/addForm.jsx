'use client'

// React Imports
import { useState, useEffect } from 'react'


// Next Imports
import dynamic from 'next/dynamic'

import axios from 'axios'

import Loader from '@components/loder'

// Component Imports
import AddOpeningForm from '@/views/recruitment/openings/RecruitmentForm'


const AddOpeningFormView = () => {
    const [loading, setLoading] = useState(false)
    const [vacant, setVacant] = useState([])
    const [department, setDepartment] = useState([])
    const [vacancyNo, setVacancyNo] = useState('')

    useEffect(() => {
        // Fetch branch data from API
        const fetchVacantBranches = async () => {
            setLoading(true)

            try {
                const response = await axios.get('/api/branch-list') // Adjust the API URL as needed
                const branches = response.data


                // Map the response to the format expected by Autocomplete (label: 'Branch Name')
                const formattedBranches = branches.map(branch => ({
                    label: branch.bunit_name,
                    id: branch.bid
                }))

                setVacant(formattedBranches) // Set the response to the `vacant` state
            } catch (error) {
                console.error('Error fetching branch list:', error)
            } finally {
                setLoading(false)
            }
        }


        // Fetch Department data from API
        const fetchDepartments = async () => {
            setLoading(true)

            try {
                const response = await axios.get('/api/department-list') // Adjust the API URL as needed
                const departments = response.data

                const formattedDepartments = departments.map(department => ({
                    label: department.deptname,
                    id: department.id
                }))

                setDepartment(formattedDepartments) // Set the response to the `vacant` state
            } catch (error) {
                console.error('Error fetching Department list:', error)
            } finally {
                setLoading(false)
            }
        }

        const getVacancyCode = async () => {
            setLoading(true)

            try {
                const response = await axios.get('/api/recruitment/openings/get-vacany-code') // Adjust the API URL as needed

                setVacancyNo(response.data.vacancyCode) // Set the response to the `vacant` state
            } catch (error) {
                console.error('Error fetching Department list:', error)
            } finally {
                setLoading(false)
            }
        }

        // Fetch Section data from API

        fetchVacantBranches()
        fetchDepartments()
        getVacancyCode()

    }, [])

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    return <AddOpeningForm vacant={vacant} department={department} vacancyno={vacancyNo} />
}

export default AddOpeningFormView
