import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      candidate_id,
      job_req_id,
      interview_type,
      interview_name,
      round,
      interview_date_time,
      interviewer,
      employee_id
    } = reqBody

    const db = await createConnection()

    //insert interview
    const interviewSQL = `INSERT INTO hr_job_interview(job_req_id, employee_id, interview_type, interview_name, round, interview_date_time, interview_status) VALUES (?,?,?,?,?,?,?)`

    const interviewValues = [job_req_id, employee_id, interview_type, interview_name, round, interview_date_time, 14]

    const [userRow] = await db.query(interviewSQL, interviewValues)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      const SQL = `INSERT INTO hr_job_interview_shedule( interview_id, candidate_id,interviewer,status) VALUES (?,?,?,?)`

      for (const interviewerGroup of interviewer) {
        for (const interviewerObj of interviewerGroup) {
          const values = [lastMID, candidate_id, interviewerObj.id, 14]

          await db.query(SQL, values)
        }
      }
    }

    if (userRow.affectedRows > 0) {
      const historySql = `INSERT INTO hr_candidate_history(candidate_id, employee_id, job_done, status_code) VALUES (?,?,?,?)`

      const historyValue = [candidate_id, employee_id, `Candidate Sheduled For Interview`, 14]

      await db.query(historySql, historyValue)

      return NextResponse.json({
        message: 'Interview saved successfuly',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
