import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_quarter_repaire
    const sql = `SELECT hr_quarter_repaire.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class,hr_quarter_repaire_master.repaire_name FROM hr_quarter_repaire 
    LEFT JOIN hr_employees ON hr_quarter_repaire.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_quarter_repaire.status = hr_approval_status.sid
    LEFT JOIN hr_quarter_repaire_master ON hr_quarter_repaire.repaire_issue = hr_quarter_repaire_master.repid
     WHERE hr_quarter_repaire.employee_id=? ORDER BY hr_quarter_repaire.qrid DESC`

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
