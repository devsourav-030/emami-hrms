import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { userID, userType } = reqBody
  let [rows] = []

  try {
    const db = await createConnection()

    if (userType == 'self') {
      const sql =
        'SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.employee_id=?'

      ;[rows] = await db.query(sql, [userID])
    } else if (userType == 'hr') {
      const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.hr_head=?`

      ;[rows] = await db.query(sql, [userID])
    } else if (userType == 'RU') {
      const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.report_user=?`

      ;[rows] = await db.query(sql, [userID])
    } else if (userType == 'DH') {
      const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.department_head=?`

      ;[rows] = await db.query(sql, [userID])
    }

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
