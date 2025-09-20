import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      employee_id,
      job_req_id,
      prefix,
      firstname,
      lastname,
      date_of_birth,
      email,
      mobile,
      pan,
      aadhaar,
      permanent_address,
      present_address,
      total_experiance,
      current_ctc,
      current_company_experiance,
      qualification,
      source,
      othersource,
      skill_set,
      cv_file,
      candidate_id,
      permission,
      reason
    } = reqBody

    const db = await createConnection()

    const sql = `UPDATE hr_job_candidates SET status=?,user_comment=? WHERE candidate_id=?`

    const values = [permission, reason, candidate_id]

    const [userRow] = await db.query(sql, values)

    if (userRow.affectedRows > 0) {
      const historySql = `INSERT INTO hr_candidate_history(candidate_id, employee_id, job_done, status_code) VALUES (?,?,?,?)`

      const historyValue = [candidate_id, employee_id, reason, permission]

      await db.query(historySql, historyValue)

      return NextResponse.json({
        message: 'Request successfuly saved',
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
    return NextResponse.json({ error: error.message })
  }
}
