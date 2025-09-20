import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { job_req_id } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_job_candidates WHERE hr_job_candidates.job_req_id=?`

    const [rows] = await db.query(sql, [job_req_id])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
