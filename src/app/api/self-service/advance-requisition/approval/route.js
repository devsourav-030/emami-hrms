import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_advance_requisition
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

    -- Fields from hr_advance_requisition
  hmr.request_id, 
  hmr.total_bill_amount, hmr.employee_id, 
    hmr.createdby, hmr.status, hmr.modifiedby, 
    hmr.created_time, hmr.modified_time, 

    -- fields form hr_advance_type
    hat.type_name,

    -- Fields from hr_employees
    he.prefix, 
    he.firstname, 
    he.lastname, 
    he.department, 
    he.job_title,

    -- Field from hr_approval_status
    has.status_name

FROM hr_module_approver_list h1
INNER JOIN hr_advance_requisition hmr ON h1.module_item_id = hmr.advid
LEFT JOIN hr_employees he ON h1.employee_id = he.emp_sap_id
LEFT JOIN hr_advance_type hat ON hmr.advance_type_id = hat.adv_type_id
LEFT JOIN hr_approval_status has ON h1.is_approved = has.sid
WHERE h1.approvar_user = ?
  AND (h1.mid = 21 OR h1.mid = 26)
  AND hmr.status = 1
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
