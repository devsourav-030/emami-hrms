import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const db = await createConnection()

    // Insert into hr_travel_expense_request
    const sql = `SELECT hr_travel_expense_request.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_travel_expense_request 
    LEFT JOIN hr_employees ON hr_travel_expense_request.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_travel_expense_request.status = hr_approval_status.sid
     ORDER BY hr_travel_expense_request.travell_exp_id DESC`

    const [rows] = await db.query(sql)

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
