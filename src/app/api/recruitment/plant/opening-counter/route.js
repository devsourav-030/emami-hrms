import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  //  console.log("ok boss");
  try {
    const reqBody = await req.json()
    const { username } = reqBody

    const db = await createConnection()

    const sql = `SELECT 
    COUNT(*) AS total_openings, 
    COALESCE(SUM(CASE WHEN plant_head_approved_user = 1 THEN 1 ELSE 0 END), 0) AS approved_openings, 
    COALESCE(SUM(CASE WHEN plant_head_approved_user = 2 THEN 1 ELSE 0 END), 0) AS rejected_openings
FROM hr_job_openings 
WHERE hr_job_openings.plant_head_user = ? 
  AND hr_job_openings.hr_approved_user = ?`

    const [rows] = await db.query(sql, [username, 1])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
