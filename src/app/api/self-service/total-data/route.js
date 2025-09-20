import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { reg_id } = reqBody

  try {
    let ResultSetArr = []
    const db = await createConnection()

    const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.reg_id=?`

    const [rows] = await db.query(sql, [reg_id])

    ResultSetArr.push({ resignData: rows })

    const sql2 = `SELECT hr_resignation_forowarding.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_forowarding LEFT JOIN hr_employees ON hr_resignation_forowarding.access_user = hr_employees.emp_sap_id WHERE hr_resignation_forowarding.reg_id=?`

    const [rows2] = await db.query(sql2, [reg_id])

    ResultSetArr.push({ approvalData: rows2 })

    return NextResponse.json(ResultSetArr)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
