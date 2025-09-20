import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { interview_shedule_id, jobId, candidate_id, permission, reason, employee_id, interview_id } = reqBody

    const db = await createConnection()

    const [updateInterviewShedule] = await db.query(
      `UPDATE hr_job_interview_shedule SET status=?,interviewer_comment=? WHERE interview_shedule_id=?`,
      [permission, reason, interview_shedule_id]
    )

    // update all shedules
    await db.query(`UPDATE hr_job_interview SET interview_status=? WHERE interview_id=?`, [17, interview_id])

    if (updateInterviewShedule.affectedRows > 0) {
      const historySql = `INSERT INTO hr_candidate_history(candidate_id, employee_id, job_done, status_code) VALUES (?,?,?,?)`

      const historyValue = [candidate_id, employee_id, `Interviewer Comment : ${reason}`, permission]

      await db.query(historySql, historyValue)

      return NextResponse.json({
        message: 'Inteview successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save Inteview',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
