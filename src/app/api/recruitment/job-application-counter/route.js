import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody

    const db = await createConnection()

    const sql = `SELECT COUNT(*) AS toal_application  FROM hr_job_applications WHERE job_req_id=?`

    const [rows] = await db.query(sql, [id])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
