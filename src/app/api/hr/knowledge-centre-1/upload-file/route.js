import { promises as fs } from 'fs'
import path from 'path'

import { NextResponse } from 'next/server'

// Max file size (2MB)
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 2 MB

export async function POST(req) {
  try {
    const formData = await req.formData()
    const file = formData.get('noticeFile') // Assume 'resume' as the input name

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 })
    }

    // Check file type
    const fileType = file.type

    const allowedTypes = [
      'application/pdf',
      'image/png',
      'image/jpg',
      'image/jpeg',
      'application/vnd.ms-powerpoint', // .ppt
      'application/vnd.openxmlformats-officedocument.presentationml.presentation', // .pptx
      'application/vnd.ms-excel', // .xls
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/msword', // .doc
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document' // .docx
    ]

    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json({ error: 'Only PDF file OR Image are allowed' }, { status: 400 })
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File size exceeds the 10 MB limit' }, { status: 400 })
    }

    // Create the upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public/upload/knowledge-centre')

    await fs.mkdir(uploadDir, { recursive: true })

    // Generate a unique filename
    const originalName = file.name
    const ext = path.extname(originalName) // Get the file extension
    const baseName = path.basename(originalName, ext) // Get the base name without extension
    const sanitizedBaseName = baseName.replace(/[^a-zA-Z0-9_-]/g, '')
    const uniqueName = `${sanitizedBaseName}-${Date.now()}${ext}`

    // Save the file to the directory with the new unique name
    const filePath = path.join(uploadDir, uniqueName)
    const fileBuffer = Buffer.from(await file.arrayBuffer())

    await fs.writeFile(filePath, fileBuffer)

    // Return success response with the file path
    return NextResponse.json({
      success: true,
      message: 'File uploaded successfully',
      filePath: `/upload/knowledge-centre/${uniqueName}`,
      fileName: uniqueName,
      status: 200
    })
  } catch (error) {
    console.error('Error uploading file:', error)

    return NextResponse.json({ error: 'Error uploading file', error }, { status: 500 })
  }
}
