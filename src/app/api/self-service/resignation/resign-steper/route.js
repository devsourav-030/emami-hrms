import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { reg_id } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT 
    CONCAT(e1.prefix, ' ', e1.firstname, ' ', e1.lastname,' [',e2.job_title,' ]') AS submitted_by,
    rr.created_time AS resign_date,rr.status AS resign_status,
    CONCAT(e2.prefix, ' ', e2.firstname, ' ', e2.lastname,' [',e2.job_title,' ]') AS accesser,
    rf.is_approved,
    rf.modified_at AS approval_time
FROM 
    hr_resignation_forowarding rf
JOIN 
    hr_resignation_register rr ON rf.reg_id = rr.reg_id
JOIN 
    hr_employees e1 ON rr.employee_id = e1.emp_sap_id 
JOIN 
    hr_employees e2 ON rf.access_user = e2.emp_sap_id 
WHERE 
    rf.reg_id = ?;`

    const [rows] = await db.query(sql, [reg_id])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
