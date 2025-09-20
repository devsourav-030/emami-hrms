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
      cv_file
    } = reqBody

    if (!cv_file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 })
    }

    const db = await createConnection()

    const sql = `INSERT INTO hr_job_candidates ( employee_id, job_req_id, prefix, firstname, lastname, date_of_birth, email, mobile, pan, aadhaar, permanent_address, present_address, total_experiance, current_ctc, current_company_experiance, qualification, source, othersource, skill_set, cv_file, status) VALUES ( ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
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
      6
    ]

    const [userRow] = await db.query(sql, values)

    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Application saved successfully. We will get back to you soon.',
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

    return response
  } catch (error) {
    return NextResponse.json({ error: error.message })
  }
}
