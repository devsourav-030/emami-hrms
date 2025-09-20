import { promises as fs } from 'fs'

import path from 'path'

import { revalidatePath } from 'next/cache'

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const { title, employee_id, category_image } = reqBody

    const db = await createConnection()

    const sql = `INSERT INTO hr_event_gallery (title, employee_id,category_image) VALUES (?,?,?)`

    const values = [title, employee_id, category_image]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      const uploadDir = path.join(process.cwd(), '/uploads/event-gallery/' + lastMID)

      await fs.mkdir(uploadDir, { recursive: true })
    }

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      revalidatePath('/event-gallery')
      revalidatePath('/hr/event-gallery')

      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
