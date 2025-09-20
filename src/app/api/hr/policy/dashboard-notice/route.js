// routes/moduleApprovals.js (or any appropriate filename)
import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const db = await createConnection()
  const reqBody = await req.json()
  const { today } = reqBody

  try {
    const sql = `SELECT * FROM hr_policy WHERE '${today}' BETWEEN start_date AND end_date`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fetching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
