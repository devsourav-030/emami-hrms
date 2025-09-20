import { promises as fs } from 'fs'
import path from 'path'

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

// Max file size (800KB)
const MAX_FILE_SIZE = 800 * 1024 // 800 KB

export async function POST(req) {
  try {
    const formData = await req.formData()

    const file = formData.get('profileImage')
    const userID = formData.get('userID')

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Check file type
    const fileType = file.type

    if (fileType !== 'image/jpeg' && fileType !== 'image/png') {
      return NextResponse.json({ error: 'Only JPG and PNG images are allowed' }, { status: 400 })
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File size exceeds the 800KB limit' }, { status: 400 })
    }

    // Create the upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public/upload/profile-image')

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

    /**
     * UPDATE IMG & DELETE OLD IMG
     */
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_employees WHERE id=?'
    const userRow = await db.query(sql, [userID])
    const userData = userRow[0]
    let OldImage = userData[0].profile_picture

    //console.log(OldImage.length);
    if (OldImage.length > 0) {
      let FullPAth = uploadDir + '/' + OldImage

      await fs.unlink(FullPAth)
    }

    const updateSql = 'UPDATE hr_employees SET profile_picture=? WHERE id=?'

    await db.query(updateSql, [uniqueName, userID])

    // Return success response with the file path
    return NextResponse.json({
      message: 'File uploaded successfully',
      filePath: `/upload/profile-image/${uniqueName}`,
      fileName: uniqueName,
      success: true,
      status: 200
    })
  } catch (error) {
    console.error('Error uploading file:', error)

    return NextResponse.json({ error: 'Error uploading file' }, { status: 500 })
  }
}
