import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_event_gallery WHERE egid= ?`

    const [rows] = await db.query(sql, [id])

    const [itemFiles] = await db.query('SELECT * FROM hr_event_gallery_image WHERE egid=?', [id])

    return NextResponse.json({
      success: true,
      itemDetails: rows, // Return first row if exists
      itemFiles: itemFiles
    })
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
