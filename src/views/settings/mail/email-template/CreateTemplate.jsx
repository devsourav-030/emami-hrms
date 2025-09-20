'use client'

import { useState, useEffect } from 'react'
import * as React from 'react'

import dynamic from 'next/dynamic';

import { useRouter } from 'next/navigation'

/* MUI Imports */
import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete } from '@mui/material'
import axios from 'axios'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
    ssr: false,
});

import Loader from '@components/loder'

const AddEmailTemplate = () => {
    const router = useRouter()

    const [formData, setFormData] = useState({
        template_name: '',
        template_type: '',
        template_subject: '',
        template_body: '',
        template_status: 1
    })

    const [templateType, setTemplateType] = useState([])

    const [errormessage, setErrorMessage] = useState('')


    useEffect(() => {
        // Fetch template types from the API on component mount
        const fetchTemplateTypes = async () => {
            try {
                const response = await axios.get('/api/settings/email/email-template-types')

                const formattedTemplateTypes = response.data.map(template => ({
                    label: template.type_name,
                    id: template.id
                }))

                setTemplateType(formattedTemplateTypes)
            } catch (error) {
                setErrorMessage('Error fetching template types.')
            }
        }

        fetchTemplateTypes()
    }, [])

    const handleFormChange = (field, value) => {
        setFormData({ ...formData, [field]: value })
    }

    const handleFormSubmit = async e => {
        e.preventDefault()

        try {
            await axios.post('/api/settings/email/save-template', formData)
            router.push('/email-template')
        } catch (error) {
            setErrorMessage('Unable to save data')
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
    }

    return (
        <Card className='m-5 p-5'>
            <CardContent>
                <Box className='flex justify-center'>
                    <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                        Add Email Template
                    </Typography>
                </Box>

                {/* Error Message */}
                <div style={{ color: 'red', textAlign: 'center' }}>{errormessage}</div>

                {/* Form Section */}
                <form className='flex justify-center' onSubmit={handleFormSubmit}>
                    <Grid container spacing={5} className='p-6 max-w-[1024px] border rounded m-5'>
                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Name</FormLabel>
                            <TextField
                                sx={{ width: '95%' }}
                                label='Name'
                                variant='outlined'
                                onChange={e => handleFormChange('template_name', e.target.value)}
                                fullWidth
                                required
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Template Type</FormLabel>
                            <Autocomplete
                                disableCloseOnSelect
                                options={templateType}
                                getOptionLabel={option => option.label || ''}
                                value={templateType.find(option => option.id === formData.template_type) || null}
                                onChange={(event, newValue) => handleFormChange('template_type', newValue ? newValue.id : '')}
                                renderInput={params => <TextField {...params} label='Template Type' />}
                                className='mt-2'
                                required
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Subject</FormLabel>
                            <TextField
                                label='Subject'
                                variant='outlined'
                                fullWidth
                                onChange={e => handleFormChange('template_subject', e.target.value)}
                                required
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Message</FormLabel>
                            <TinyMceEditor
                                value={formData.template_body} // Editor content
                                initialValue={formData.template_body}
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

                        <Grid item xs={12} className='flex gap-4 flex-wrap flex-row-reverse'>
                            <Button variant='contained' type='submit'>
                                Save Template
                            </Button>
                            <Button variant='outlined' onClick={handleClearForm}>
                                Cancel
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    )
}

export default AddEmailTemplate
