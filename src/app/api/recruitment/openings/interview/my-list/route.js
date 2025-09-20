import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_job_interview_shedule.*,
     hr_job_opening_status.status_name,hr_job_opening_status.icon_class,hr_job_openings.id as jobID,hr_job_openings.vacancyno,hr_job_openings.job_title,hr_job_interview.interview_type, hr_job_interview.interview_name, hr_job_interview.round, hr_job_interview.interview_date_time
    FROM hr_job_interview_shedule 
    LEFT JOIN hr_job_opening_status ON hr_job_interview_shedule.status = hr_job_opening_status.sid 
    LEFT JOIN hr_job_interview ON hr_job_interview_shedule.interview_id = hr_job_interview.interview_id
     LEFT JOIN hr_job_openings ON hr_job_interview.job_req_id = hr_job_openings.id 
    WHERE hr_job_interview_shedule.interviewer=? AND hr_job_interview_shedule.status!=14`

    const [rows] = await db.query(sql, [userId])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
