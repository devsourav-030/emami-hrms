import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_job_candidates.*,hr_job_openings.id as opening_id, hr_job_openings.vacancyno, hr_job_openings.job_title
    FROM hr_job_candidates 
    LEFT JOIN hr_job_openings ON hr_job_candidates.job_req_id = hr_job_openings.id 
    WHERE hr_job_candidates.job_req_id=? AND (hr_job_candidates.status='10' OR hr_job_candidates.status='12')`

    const [rows] = await db.query(sql, [id])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
