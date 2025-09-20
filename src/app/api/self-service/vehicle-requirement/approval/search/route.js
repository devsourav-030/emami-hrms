import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let reqBody

  try {
    reqBody = await req.json()
  } catch (error) {
    console.error('Error parsing JSON:', error)

    return NextResponse.json({ error: 'Invalid JSON format' }, { status: 400 })
  }

  const { approver, fromDate, toDate } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT
    h1.aid AS approval_id,
    h1.module_item_id,
    h1.employee_id,
    h1.approval_leavel,
    h1.approvar_user,
    h1.user_comment,
    h1.is_approved,
    h1.approval,
    h1.business_unit_id,
    
    -- Fields from hr_vehicle_requirement
    hmr.purpose,
    hmr.created_time,
    hmr.journy_start_status,
    hmr.return_journy_status,
    hmr.request_id,
    
    -- Fields from hr_employees
    he.prefix,
    he.firstname,
    he.lastname,
    he.department,
    he.job_title,

    -- Field from hr_approval_status
    has.status_name

FROM hr_module_approver_list h1
INNER JOIN hr_vehicle_requirement hmr 
       ON h1.module_item_id = hmr.vhrid
LEFT JOIN hr_employees he 
       ON h1.employee_id = he.emp_sap_id
LEFT JOIN hr_approval_status has 
       ON h1.is_approved = has.sid
WHERE 
    h1.approvar_user = ${approver}
    AND h1.mid = 18
    AND hmr.status = 1
    AND h1.is_approved = 1
    AND (
        (DATE(hmr.journy_date) BETWEEN '${fromDate}' AND '${toDate}')
        OR (DATE(hmr.return_journy_date) BETWEEN '${fromDate}' AND '${toDate}')
    )
ORDER BY hmr.vhrid DESC`

    // const [rows] = await db.query(sql, [approver, fromDate, toDate, fromDate, toDate])
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Database Query Error:', error)

    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
