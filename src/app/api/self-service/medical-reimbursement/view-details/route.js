import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT 
    -- Existing fields
    hr_medical_reimbursement.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.employee_Id as userEmployeeID,
    hr_employees.job_title,
    hr_employees.business_unit_id,
    hr_approval_status.status_name,
    hr_approval_status.icon_class,

    -- New fields with conditional logic
    CASE 
       WHEN hr_medical_reimbursement.patient_relation_id = 0 
            THEN 'Self'
       ELSE hr_family.name
    END AS relation_name,
    
    CASE 
       WHEN hr_medical_reimbursement.patient_relation_id = 0 
            THEN CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname)
       ELSE hr_family_member.family_name
    END AS family_member_name

FROM hr_medical_reimbursement
LEFT JOIN hr_employees 
       ON hr_medical_reimbursement.employee_id = hr_employees.emp_sap_id
LEFT JOIN hr_approval_status 
       ON hr_medical_reimbursement.status = hr_approval_status.sid
LEFT JOIN hr_family_member 
       ON hr_medical_reimbursement.patient_relation_id = hr_family_member.fid
LEFT JOIN hr_family 
       ON hr_family_member.family_id = hr_family.id
WHERE hr_medical_reimbursement.mid = ?`

    const [rows] = await db.query(sql, [id])

    const [itemFiles] = await db.query('SELECT * FROM hr_module_upload_file_list WHERE module_item_id=? AND mid=?', [
      id,
      15
    ])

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
    AND hr_module_approver_list.mid = 15 
  ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id]
    )

    return NextResponse.json({
      success: true,
      reimbursementDetails: rows, // Return first row if exists
      medicalFiles: itemFiles,
      approvalHistory: approvalDetails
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
