import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    // Insert into hr_knowledge_centre
    const sql = `SELECT hr_knowledge_centre.*,hr_knowledge_centre_files.upload_file_name as category_image FROM hr_knowledge_centre
    LEFT JOIN hr_knowledge_centre_files ON hr_knowledge_centre.knID = hr_knowledge_centre_files.knID
    WHERE hr_knowledge_centre.parrent_id='0' AND hr_knowledge_centre.is_active='1' ORDER BY hr_knowledge_centre.title ASC`

    const [rows] = await db.query(sql)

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
