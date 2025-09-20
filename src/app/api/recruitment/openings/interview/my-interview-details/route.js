import { NextResponse } from 'next/server'

import dayjs from 'dayjs'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { jobID, interviewID, interview_shedule_id, candidate_id } = reqBody

    const db = await createConnection()

    const [jobData] = await db.query(`SELECT id, job_title, vacancyno FROM hr_job_openings WHERE id = '${jobID}'`)
    const [InterviewData] = await db.query(`SELECT * FROM hr_job_interview WHERE interview_id = '${interviewID}'`)

    const [InterviewSheduleData] = await db.query(`SELECT hr_job_interview_shedule.*,  hr_job_opening_status.status_name
      FROM hr_job_interview_shedule LEFT JOIN hr_job_opening_status ON hr_job_interview_shedule.status = hr_job_opening_status.sid WHERE interview_shedule_id = '${interview_shedule_id}'`)

    const [candidateData] = await db.query(`SELECT * FROM hr_job_candidates WHERE candidate_id = '${candidate_id}'`)

    return NextResponse.json({
      success: true,
      InterviewData: InterviewData,
      candidateData: candidateData,
      InterviewSheduleData: InterviewSheduleData,
      jobData: jobData
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message })
  }
}
