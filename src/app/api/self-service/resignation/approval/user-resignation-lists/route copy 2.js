import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { userID } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT hr_resignation_register.*,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE (hr_resignation_register.ru_user = ${userID} OR hr_resignation_register.ceo_user = ${userID} OR hr_resignation_register.hr_user = ${userID}) AND (hr_resignation_register.status=0 OR hr_resignation_register.status=2)`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
