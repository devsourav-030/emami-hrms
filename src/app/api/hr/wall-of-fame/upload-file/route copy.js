import { promises as fs } from 'fs'
import path from 'path'

import { NextResponse } from 'next/server'

// Max file size (2MB)
const MAX_FILE_SIZE = 1 * 1024 * 1024 // 2 MB

export async function POST(req) {
  try {
    const formData = await req.formData()
    const file = formData.get('wallimage') // Assume 'resume' as the input name
    const awardFreq = formData.get('awardFreq') // Assume 'resume' as the input name
    
    
    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 })
    }

    // Check file type
    const fileType = file.type

    console.log(fileType)

    const allowedTypes = ['image/png', 'image/jpg', 'image/jpeg']

    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json({ error: 'Only Image are allowed' }, { status: 400 })
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File size exceeds the 2MB limit' }, { status: 400 })
    }

    // Create the upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), `public/upload/wall-of-fame/${awardFreq}`)

    await fs.mkdir(uploadDir, { recursive: true })

    // Generate a unique filename
    const originalName = file.name
    const ext = path.extname(originalName) // Get the file extension
    const baseName = path.basename(originalName, ext) // Get the base name without extension
    const sanitizedBaseName = baseName.replace(/[^a-zA-Z0-9_-]/g, '')
    const uniqueName = `${sanitizedBaseName}-${Date.now()}${ext}` // Append timestamp to the original name

    // Save the file to the directory with the new unique name
    const filePath = path.join(uploadDir, uniqueName)
    const fileBuffer = Buffer.from(await file.arrayBuffer())

    await fs.writeFile(filePath, fileBuffer)

    // Return success response with the file path
    return NextResponse.json({
      success: true,
      message: 'File uploaded successfully',
      filePath: `/upload/wall-of-fame/${awardFreq}/${uniqueName}`,
      fileName: uniqueName,
      status: 200
    })
  } catch (error) {
    console.error('Error uploading file:', error)

    return NextResponse.json({ error: 'Error uploading file', error }, { status: 500 })
  }
}
