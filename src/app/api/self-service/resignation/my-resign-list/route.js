import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { userID } = reqBody

  try {
    const db = await createConnection()
    const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id LEFT JOIN hr_approval_status ON hr_resignation_register.status = hr_approval_status.sid WHERE hr_resignation_register.employee_id=? ORDER BY hr_resignation_register.reg_id DESC`
    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
