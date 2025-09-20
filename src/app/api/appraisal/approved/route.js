import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_appraisal_approver_list.aid as approval_id,hr_appraisal_approver_list.modified_at as approval_date,hr_appraisal_approver_list.apprisal_id,hr_appraisal_approver_list.approval_leavel, 
     CASE 
        WHEN hr_appraisal_approver_list.approval_leavel = 1 THEN 'Appraiser'
        WHEN hr_appraisal_approver_list.approval_leavel = 2 THEN 'Reviewer'
        ELSE 'other'
    END AS approval_role,
hr_appraisal.aprconid,hr_appraisal.employee_id, hr_appraisal.financial_year, hr_appraisal.created_time,
 hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,
    hr_employees.department,hr_employees.job_title,
    hr_approval_status.status_name,hr_approval_status.icon_class 

FROM hr_appraisal_approver_list 
 LEFT JOIN hr_employees ON hr_appraisal_approver_list.employee_id = hr_employees.emp_sap_id
 LEFT JOIN hr_appraisal ON hr_appraisal_approver_list.apprisal_id = hr_appraisal.apid
LEFT JOIN hr_approval_status ON hr_appraisal_approver_list.is_approved = hr_approval_status.sid 
WHERE hr_appraisal_approver_list.is_approved > 1 AND  hr_appraisal_approver_list.approvar_user=? ORDER BY hr_appraisal_approver_list.apprisal_id DESC`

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
