import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT 
    hr_lta_reimbursement.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.job_title,
    hr_approval_status.status_name,
    hr_approval_status.icon_class,
    CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname) AS full_name
FROM hr_lta_reimbursement
    LEFT JOIN hr_employees ON hr_lta_reimbursement.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_lta_reimbursement.status = hr_approval_status.sid
WHERE date(hr_lta_reimbursement.created_time) BETWEEN date('${fromDate}') AND date('${toDate}')   
ORDER BY hr_lta_reimbursement.ltaid DESC`

   
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
