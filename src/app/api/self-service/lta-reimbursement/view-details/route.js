import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_lta_reimbursement.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.mobile,hr_employees.employee_Id as userEmployeeID,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_lta_reimbursement 
    LEFT JOIN hr_employees ON hr_lta_reimbursement.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_lta_reimbursement.status = hr_approval_status.sid
     WHERE hr_lta_reimbursement.ltaid=?`

    const [rows] = await db.query(sql, [id])
    const employeeID = rows[0].employee_id

    const [itemFiles] = await db.query('SELECT * FROM hr_module_upload_file_list WHERE module_item_id=? AND mid=?', [
      id,
      16
    ])

    const [Families] = await db.query(
      `SELECT hr_family_member.*, hr_family.name AS relation_name FROM hr_family_member JOIN hr_family ON hr_family_member.family_id = hr_family.id WHERE hr_family_member.employee_id = ${employeeID}  AND hr_family_member.is_active='1' ORDER BY hr_family_member.fid DESC`
    )

    const [selectedFamilies] = await db.query(`SELECT fid FROM hr_lta_families WHERE ltaid=?`, [id])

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
  AND hr_module_approver_list.mid = 16 
ORDER BY hr_module_approver_list.approval_leavel ASC;
`,
      [id]
    )

    return NextResponse.json({
      success: true,
      ltaDetails: rows, // Return first row if exists
      Families: Families,
      selectedFamilies: selectedFamilies,
      approvalHistory: approvalDetails,
      LtaFiles: itemFiles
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
