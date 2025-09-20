import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_sparsh
    const sql = `SELECT hr_sparsh.*,hr_sparsh_category.cat_name , hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_sparsh 
    LEFT JOIN hr_employees ON hr_sparsh.employee_id = hr_employees.emp_sap_id
     LEFT JOIN hr_sparsh_category ON hr_sparsh.concern = hr_sparsh_category.scatid
    LEFT JOIN hr_approval_status ON hr_sparsh.status = hr_approval_status.sid
     WHERE hr_sparsh.employee_id=? ORDER BY hr_sparsh.sid DESC`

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
