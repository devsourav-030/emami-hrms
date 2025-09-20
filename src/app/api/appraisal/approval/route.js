import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_appraisal
    const sql = `SELECT 
    h1.aid AS approval_id, 
    h1.apprisal_id, 
    h1.employee_id, 
    h1.approval_leavel,
     CASE 
        WHEN h1.approval_leavel = 1 THEN 'Appraiser'
        WHEN h1.approval_leavel = 2 THEN 'Reviewer'
        ELSE 'other'
    END AS approval_role, 
    h1.approvar_user, 
    h1.user_comment, 
    h1.is_approved, 
    h1.approval, 

    -- Fields from hr_appraisal
     hmr.aprconid,hmr.employee_id, hmr.status,hmr.created_time, hmr.modified_time,hmr.financial_year, 

    -- Fields from hr_employees
    he.prefix, 
    he.firstname, 
    he.lastname, 
    he.department, 
    he.job_title,

    -- Field from hr_approval_status
    has.status_name

FROM hr_appraisal_approver_list h1
LEFT JOIN hr_appraisal hmr ON h1.apprisal_id = hmr.apid
LEFT JOIN hr_employees he ON h1.employee_id = he.emp_sap_id
LEFT JOIN hr_approval_status has ON h1.is_approved = has.sid

WHERE h1.approvar_user = ?
  AND (hmr.status = 1 || hmr.status = 4)
  AND h1.is_approved = 1
ORDER BY h1.approval_leavel ASC`

    const [rows] = await db.query(sql, [userId])

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
