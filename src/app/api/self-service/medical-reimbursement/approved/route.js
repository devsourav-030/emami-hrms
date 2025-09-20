import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_medical_reimbursement
    const sql = `SELECT hr_module_approver_list.aid as approval_id,hr_module_approver_list.modified_at as approval_date,hr_module_approver_list.module_item_id, 
hr_medical_reimbursement.total_bill_amount,hr_medical_reimbursement.request_id, hr_medical_reimbursement.approva_year, hr_medical_reimbursement.created_time,
 hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,
    hr_employees.department,hr_employees.job_title,
    hr_approval_status.status_name,hr_approval_status.icon_class 

FROM hr_module_approver_list 
 LEFT JOIN hr_employees ON hr_module_approver_list.employee_id = hr_employees.emp_sap_id
 LEFT JOIN hr_medical_reimbursement ON hr_module_approver_list.module_item_id = hr_medical_reimbursement.mid
LEFT JOIN hr_approval_status ON hr_module_approver_list.is_approved = hr_approval_status.sid 
WHERE hr_module_approver_list.mid='15' AND hr_module_approver_list.is_approved > 1 AND hr_module_approver_list.approvar_user=? GROUP BY hr_module_approver_list.module_item_id ORDER BY hr_module_approver_list.module_item_id DESC`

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
