import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { applicant_id } = reqBody

    const db = await createConnection()

    const sql = `SELECT hr_job_interview_shedule.*,
     hr_employees.firstname as empFirstName,
     hr_employees.lastname as empLastName,
     hr_employees.emp_sap_id
     FROM hr_job_interview_shedule
     LEFT JOIN hr_employees ON hr_job_interview_shedule.interviewer = hr_employees.emp_sap_id WHERE hr_job_interview_shedule.applicant_id=?`

    //const sql = `SELECT * FROM hr_job_interview_shedule WHERE hr_job_interview_shedule.applicant_id=?`
    const [rows] = await db.query(sql, [applicant_id])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
