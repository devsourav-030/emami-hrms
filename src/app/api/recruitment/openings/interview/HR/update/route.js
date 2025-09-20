import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { interview_name, interview_date_time, employee_id, is_cancel, user_comment, interview_id } = reqBody

    const db = await createConnection()

    if (is_cancel == 1) {
      const [updateInterview] = await db.query(
        `UPDATE hr_job_interview SET interview_status=?,user_comment=? WHERE interview_id=?`,
        [16, user_comment, interview_id]
      )

      // update all shedules
      await db.query(`UPDATE hr_job_interview_shedule SET status=? WHERE interview_id=?`, [16, interview_id])

      if (updateInterview.affectedRows > 0) {
        return NextResponse.json({
          message: 'Inteview successfuly canceled',
          success: true,
          status: 200
        })
      } else {
        return NextResponse.json({
          message: 'Unable to cancel Inteview',
          success: false,
          status: 400
        })
      }
    } else {
      const [updateInterview] = await db.query(
        `UPDATE hr_job_interview SET interview_name=?,interview_date_time=?,interview_status=? WHERE interview_id=?`,
        [interview_name, interview_date_time, 14, interview_id]
      )

      if (updateInterview.affectedRows > 0) {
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
    }
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
