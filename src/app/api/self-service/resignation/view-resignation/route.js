import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()
    const sql = `SELECT hr_resignation_register.*,hr_employees.emp_sap_id,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.resignation_days FROM hr_resignation_register LEFT JOIN hr_employees ON hr_resignation_register.employee_id = hr_employees.emp_sap_id WHERE hr_resignation_register.reg_id=? `
    const [rows] = await db.query(sql, [id])

    const [itemFiles] = await db.query('SELECT * FROM hr_module_upload_file_list WHERE module_item_id=? AND mid=?', [
      id,
      22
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
    AND hr_module_approver_list.mid = 22 
  ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id]
    )

    return NextResponse.json({
      success: true,
      applicationData: rows, // Return first row if exists
      resignationFiles: itemFiles,
      approvalHistory: approvalDetails
    })
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
