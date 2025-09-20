import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  //  console.log("ok boss");
  try {
    const reqBody = await req.json()
    const { username } = reqBody
    const db = await createConnection()

    const sql = `SELECT COUNT(*) AS total_openings, 
        SUM(CASE WHEN status = 1 THEN 1 ELSE 0 END) AS approved_openings, 
        SUM(CASE WHEN status = 3 THEN 1 ELSE 0 END) AS rejected_openings
        FROM hr_job_openings  WHERE hr_job_openings.created_by=?`

    const [rows] = await db.query(sql, [username])

    

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
