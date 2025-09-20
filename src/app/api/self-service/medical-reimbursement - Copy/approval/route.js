import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_medical_reimbursement
    const sql = `SELECT 
    h1.approval_id, h1.mid, h1.employee_id, h1.approval_leavel, 
    h1.approvar_user, h1.user_comment, h1.is_approved, 
    hmr.total_bill_amount, hmr.employe_id, hmr.approva_year, 
    hmr.createdby, hmr.status, hmr.modifiedby, 
    hmr.created_time, hmr.modified_time, 
    he.prefix, he.firstname, he.lastname, he.department, he.job_title,
    has.status_name

FROM hr_medical_reimbursement_approvals h1
LEFT JOIN hr_medical_reimbursement hmr ON h1.mid = hmr.mid
LEFT JOIN hr_employees he ON h1.employee_id = he.emp_sap_id
LEFT JOIN hr_approval_status has ON h1.is_approved = has.sid

WHERE h1.approvar_user = 90001870
AND hmr.status = 1  -- Added condition to ensure hr_lta_reimbursement.status = 1
AND (
    (h1.approval_leavel = 1 AND h1.is_approved = 1)
    OR (
        h1.approval_leavel > 1 
        AND EXISTS (
            SELECT 1 
            FROM hr_medical_reimbursement_approvals h2
            WHERE h2.mid = h1.mid
            AND h2.approval_leavel = h1.approval_leavel - 1
            AND h2.is_approved = 2
        )
    )
)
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
