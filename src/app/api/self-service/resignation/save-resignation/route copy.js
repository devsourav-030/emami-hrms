import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

  

    const { employeeCode, lastWorkingDay, resignCause, reportUser, userDepartmentHead, userHrHead } = reqBody

    const db = await createConnection()

    const sql = `INSERT INTO hr_resignation_register(employee_id, last_working_day, resignCause, report_user, department_head, hr_head,status) VALUES (?,?,?,?,?,?,?)`

    const values = [employeeCode, lastWorkingDay, resignCause, reportUser, userDepartmentHead, userHrHead, 0]

    const userRow = await db.query(sql, values)

    const response = NextResponse.json({
      message: 'Application saved successfully. We will get back to you soon.',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
