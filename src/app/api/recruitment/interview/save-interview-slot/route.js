import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      applicant_id,
      job_id,
      duration,
      interviewer_id,
      application_hr_status,
      rejection_cause,
      username,
      interview_date_time,
      interview_endtime
    } = reqBody

    const db = await createConnection()

    if (application_hr_status == 1) {
      //book slot
      const countQuery = `
      SELECT COUNT(*) AS round_count
      FROM hr_job_interview_shedule
      WHERE applicant_id = ? AND job_id = ?
    `

      const [rows] = await db.query(countQuery, [applicant_id, job_id])
      const roundCount = rows[0].round_count
      const newRound = roundCount + 1

      const SQL = `INSERT INTO hr_job_interview_shedule( applicant_id, job_id, round, interview_date_time, interview_end, duration, interviewer, interview_status) VALUES (?,?,?,?,?,?,?,?)`

      const values = [
        applicant_id,
        job_id,
        newRound,
        interview_date_time,
        interview_endtime,
        duration,
        interviewer_id,
        0
      ]

      await db.query(SQL, values)
    } else {
      // reject application
      const now = new Date()
      const currentDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
      const SQL = `UPDATE hr_job_applications SET status=?,rejection_cause=?,rejected_by=?,rejected_on=?WHERE id=?`

      const values = [2, rejection_cause, username, currentDate, applicant_id]

      await db.query(SQL, values)
    }

    const response = NextResponse.json({
      message: 'Save successful',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
