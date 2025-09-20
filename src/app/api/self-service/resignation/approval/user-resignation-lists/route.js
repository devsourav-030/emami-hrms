import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { userID } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT hr_resignation_forowarding.*,
hr_resignation_register.last_working_day,
hr_resignation_register.resignCause,
hr_resignation_register.status,
hr_employees.firstname,
hr_employees.lastname,
hr_employees.department,
hr_employees.emp_sap_id,
hr_employees.job_title
 FROM hr_resignation_forowarding 
 LEFT JOIN hr_employees ON hr_resignation_forowarding.resignation_by = hr_employees.emp_sap_id 
 LEFT JOIN hr_resignation_register ON hr_resignation_forowarding.reg_id = hr_resignation_register.reg_id 
 WHERE hr_resignation_forowarding.access_user=? AND hr_resignation_forowarding.is_approved=0`

    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
