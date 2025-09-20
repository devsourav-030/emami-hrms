import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_advance_requisition
    const sql = `SELECT hr_advance_requisition.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class,hr_advance_type.type_name FROM hr_advance_requisition 
    LEFT JOIN hr_employees ON hr_advance_requisition.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_advance_type ON hr_advance_requisition.advance_type_id = hr_advance_type.adv_type_id
    LEFT JOIN hr_approval_status ON hr_advance_requisition.status = hr_approval_status.sid
     WHERE hr_advance_requisition.employee_id=? ORDER BY hr_advance_requisition.advid DESC`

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
