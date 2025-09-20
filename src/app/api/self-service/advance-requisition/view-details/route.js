import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_advance_requisition.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.email,hr_employees.mobile,hr_employees.employee_Id as userEmployeeID,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_advance_requisition 
    LEFT JOIN hr_employees ON hr_advance_requisition.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_advance_requisition.status = hr_approval_status.sid
     WHERE hr_advance_requisition.advid=?`

    const [rows] = await db.query(sql, [id])

    const advance_type_id = rows[0].advance_type_id
    let ModuleID = 21

    if (advance_type_id == '6') {
      ModuleID = 26
    }

    const [approvalDetails] = await db.query(
      `SELECT 
    hr_module_approver_list.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.job_title,
    hr_approval_status.status_name,
    hr_approval_status.icon_class
FROM hr_module_approver_list 
LEFT JOIN hr_employees 
    ON hr_module_approver_list.approvar_user = hr_employees.emp_sap_id
LEFT JOIN hr_approval_status 
    ON hr_module_approver_list.is_approved = hr_approval_status.sid  
WHERE hr_module_approver_list.module_item_id = ? 
  AND hr_module_approver_list.mid = ? 
ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id,ModuleID]
    )

    const sql2 = `SELECT adv_type_id, type_name FROM hr_advance_type WHERE is_active='1' ORDER BY adv_type_id ASC`
    const [advanceTypes] = await db.query(sql2)

    return NextResponse.json({
      success: true,
      reimbursementDetails: rows, // Return first row if exists
      approvalHistory: approvalDetails,
      advanceTypes: advanceTypes
    })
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
