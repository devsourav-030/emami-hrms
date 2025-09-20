import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { parrtent_id } = reqBody
    const db = await createConnection()

    // Insert into hr_sparsh
    const sql = `SELECT apprisal_mode_id, parrtent_id, appraisal_name FROM hr_appraisal_mode WHERE parrtent_id=? ORDER BY apprisal_mode_id ASC`

    const [rows] = await db.query(sql, [parrtent_id])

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
