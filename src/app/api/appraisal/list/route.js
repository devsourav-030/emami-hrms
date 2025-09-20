import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_travel_expense_request
    const sql = `SELECT hr_appraisal.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_appraisal_status.status_name,hr_appraisal_status.icon_class FROM hr_appraisal 
    LEFT JOIN hr_employees ON hr_appraisal.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_appraisal_status ON hr_appraisal.status = hr_appraisal_status.sid
     WHERE hr_appraisal.employee_id=? AND hr_appraisal.is_current='1' ORDER BY hr_appraisal.apid DESC`

    const [rows] = await db.query(sql, [userId])

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
