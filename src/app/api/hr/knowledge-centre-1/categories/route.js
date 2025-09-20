import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const db = await createConnection()

    // Insert into hr_knowledge_centre
    const sql = `SELECT 
    n1.knid,
    n1.parrent_id,
    n1.title AS category_name,
    COALESCE(n2.title, '') AS parrent_name,  -- Get parent title if exists, else empty
    n1.post_description,
    n1.category_image,
    n1.type,
    n1.employee_id,
    n1.created_time,
    n1.modified_time
FROM hr_knowledge_centre n1
LEFT JOIN hr_knowledge_centre n2 ON n1.parrent_id = n2.knid  -- Join to get parent title
WHERE n1.type = 'C'
ORDER BY n1.title ASC`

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
