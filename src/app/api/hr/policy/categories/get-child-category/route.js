import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()
    const reqBody = await req.json()
    const { id } = reqBody

    // Insert into hr_policy
    const sql = `SELECT * FROM hr_policy WHERE type = 'C' AND parrent_id=? ORDER BY title ASC`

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
