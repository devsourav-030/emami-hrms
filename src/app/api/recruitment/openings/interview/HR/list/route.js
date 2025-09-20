import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  try {
    const db = await createConnection()

    const sql = `SELECT hr_job_interview.*,
   hr_job_opening_status.status_name,hr_job_opening_status.icon_class,  
    hr_job_openings.vacancyno,hr_job_openings.job_title
     FROM hr_job_interview
      LEFT JOIN hr_job_opening_status ON hr_job_interview.interview_status = hr_job_opening_status.sid 
     LEFT JOIN hr_job_openings ON hr_job_interview.job_req_id = hr_job_openings.id  ORDER BY  hr_job_interview.interview_id DESC`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
