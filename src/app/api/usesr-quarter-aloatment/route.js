import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  //  console.log("ok boss");
  const reqBody = await req.json()
  const { userId } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT hr_quarter.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_quarter_list.name FROM hr_quarter 
    LEFT JOIN hr_employees ON hr_quarter.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_quarter_list ON hr_quarter.qid = hr_quarter_list.id
     WHERE hr_quarter.employee_id=? AND hr_quarter.status='Y' ORDER BY hr_quarter.id DESC`

    const [rows] = await db.query(sql, [userId])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
