import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()
    const reqBody = await req.json()
    const { id } = reqBody

    // Insert into hr_notice_board
    const sql = `SELECT hr_event_gallery_image.egiid, hr_event_gallery_image.egid , hr_event_gallery_image.image_name, hr_event_gallery.title
FROM hr_event_gallery_image
JOIN hr_event_gallery ON hr_event_gallery_image.egid = hr_event_gallery.egid
WHERE hr_event_gallery.egid = ?`

    const [rows] = await db.query(sql, [id])
    
    
    return NextResponse.json(rows) 
    
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
