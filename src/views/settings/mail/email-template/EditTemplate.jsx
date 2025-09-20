'use client'
import { useState, useEffect } from 'react'
import * as React from 'react'

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation'

/* MUI Imports */

import Link from 'next/link';

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormLabel from '@mui/material/FormLabel'
import Box from '@mui/material/Box'
import Autocomplete from '@mui/material/Autocomplete'


// Internal component imports



import axios from 'axios';

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

import Loader from '@components/loder'



const addemailtemplate = ({ mode }) => {
    const router = useRouter()
    const openingID = mode.id

    const initDatas = {
        template_name: '',
        template_type: '',
        template_subject: '',
        template_body: '',
        template_status: 1
    }

    const [formData, setFormData] = useState(initDatas)
    const [templateType, setTemplateType] = useState([])
    const [errormessage, setErrorMessage] = useState('')
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch Department data from API
        const fetchTemplateTypes = async () => {
            try {
                const response = await axios.get('/api/settings/email/email-template-types')
                const templates = response.data

                const formattedTemplateTypes = templates.map(template => ({
                    label: template.type_name,
                    id: template.id
                }))

                setTemplateType(formattedTemplateTypes)
            } catch (error) {
                console.error('Error fetching Template list:', error)
            }
        }

        fetchTemplateTypes()
    }, [])

    useEffect(() => {
        const fetchOpeningData = async () => {
            try {
                const response = await axios.post('/api/settings/email/email-template', { id: openingID })
                const openingData = response.data[0]

                setFormData({
                    template_name: openingData.template_name || '',
                    template_type: openingData.template_type || '',
                    template_subject: openingData.template_subject || '',
                    template_body: openingData.template_body || '',
                    template_status: openingData.template_status || ''
                })
            } catch (error) {
                console.error('Error fetching opening data:', error)
                setErrorMessage('Unable to fetch opening data')
            } finally {
                setLoading(false); // Set loading to false after data fetch
            }
        }

        fetchOpeningData()
    }, [openingID])

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
    }

    const handelFormSubmit = async e => {
        e.preventDefault()

        const updatedFormData = { ...formData, id: openingID }

        try {
            const response = await axios.post('/api/settings/email/update-template', updatedFormData)

            router.push('/settings/mail/email-template')
        } catch (error) {
            console.log(error)
            setErrorMessage('Unable To save Data')
        }
    }

    const handleClearForm = () => {
        setFormData({
            template_name: '',
            template_type: '',
            template_subject: '',
            template_body: '',
            template_status: 1
        })

        // setSelectedTemplateType(null)
    }

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Grid container spacing={0} className='p-0 max-is-[1024px] m-0'>
                        <Grid item xs={12}>
                            <Box className='flex justify-between'>
                                <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                                    Edit Email Template
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>

                {/* Form Section */}
                <div style={{ color: 'red', textAlign: 'center' }}> {errormessage} </div>
                <form className='flex justify-center' onSubmit={handelFormSubmit}>
                    <Grid container spacing={5} className='p-6 max-is-[1024px] border rounded m-5'>
                        <Grid item xs={6}>
                            <Grid container spacing={0.5} alignItems='center'>
                                <Grid item xs={2} sx={{ padding: 0 }}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
                                </Grid>
                                <Grid xs={10}>
                                    <TextField
                                        id='outlined-basic'
                                        sx={{ width: '95%' }}
                                        label='Name'
                                        variant='outlined'
                                        value={formData.template_name}
                                        onChange={e => handleFormChange('template_name', e.target.value)}
                                        fullWidth
                                        required
                                    />
                                </Grid>
                            </Grid>
                        </Grid>

                        <Grid item xs={6}>
                            <Grid container spacing={0.5} alignItems='center'>
                                <Grid item xs={2}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Template Type</FormLabel>
                                </Grid>
                                <Grid xs={10}>
                                    <Autocomplete
                                        required
                                        disableCloseOnSelect
                                        id='combo-box-demo'
                                        options={templateType}
                                        getOptionLabel={option => option.label || ''}
                                        value={templateType.find(option => option.id === formData.template_type) || null}
                                        onChange={(event, newValue) => handleFormChange('template_type', newValue ? newValue.id : '')}
                                        renderInput={params => <TextField {...params} label='Template Type' />}
                                        className='mt-2'
                                    />
                                </Grid>
                            </Grid>
                        </Grid>

                        <Grid item xs={12}>
                            <Grid container spacing={0.5} alignItems='center'>
                                <Grid item xs={1}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Subject</FormLabel>
                                </Grid>
                                <Grid xs={11}>
                                    <TextField
                                        id='type'
                                        label='Subject'
                                        variant='outlined'
                                        value={formData.template_subject}
                                        fullWidth
                                        onChange={e => handleFormChange('template_subject', e.target.value)}
                                        required
                                    />
                                </Grid>
                            </Grid>
                        </Grid>

                        <Grid item xs={12}>
                            <Grid container spacing={0.5} alignItems='center'>
                                <Grid item xs={1}>
                                    <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Message </FormLabel>
                                </Grid>
                                <Grid xs={11}>
                                    <TinyMceEditor
                                        value={formData.template_body} // Editor content
                                        init={{
                                            menubar: false,
                                            plugins: [
                                                'advlist',
                                                'anchor',
                                                'autolink',
                                                'link',
                                                'lists',
                                                'searchreplace',
                                                'table',
                                                'wordcount',
                                                'code',
                                                'directionality'

                                            ],
                                            toolbar:
                                                'undo redo | blocks | ' +
                                                'bold italic underline forecolor | alignleft aligncenter ' +
                                                'alignright alignjustify | bullist numlist outdent indent | ' +
                                                'code directionality media table preview image emoticons',
                                            content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                                        }}
                                        onEditorChange={content => handleFormChange('template_body', content)}
                                    />
                                </Grid>
                            </Grid>
                        </Grid>

                        <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
                            <Button variant='contained' type='submit'>
                                Save Template
                            </Button>
                            <Button variant='outlined' >
                                <Link href="/settings/mail/email-template">
                                    Back
                                </Link>
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    )
}

export default addemailtemplate
