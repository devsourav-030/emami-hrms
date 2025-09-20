import { createConnection } from '@configs/dbConnect'

import { NextResponse } from 'next/server'

export async function GET(req) {
  //  console.log("ok boss");

  try {
    const db = await createConnection()
     const sql = "SELECT hr_top_management.id,hr_top_management.parent_id,hr_top_management.employee_Id,hr_employees.profile_picture,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname, hr_employees.department, hr_employees.job_title FROM hr_top_management LEFT JOIN hr_employees ON hr_top_management.employee_Id=hr_employees.emp_sap_id ORDER BY hr_top_management.parent_id ASC";
    const [rows] = await db.query(sql)
    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message })
  }
}
