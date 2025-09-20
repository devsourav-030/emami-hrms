import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_medical_reimbursement.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.business_unit_id,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_medical_reimbursement 
    LEFT JOIN hr_employees ON hr_medical_reimbursement.employe_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_medical_reimbursement.status = hr_approval_status.sid
     WHERE hr_medical_reimbursement.mid=?`

    const [rows] = await db.query(sql, [id])

    const [itemFiles] = await db.query('SELECT * FROM hr_medical_reimbursement_files WHERE mid=?', [id])

    const [approvalDetails] = await db.query(
      `SELECT hr_medical_reimbursement_approvals.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_medical_reimbursement_approvals 
    LEFT JOIN hr_employees ON hr_medical_reimbursement_approvals.approvar_user = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_medical_reimbursement_approvals.is_approved = hr_approval_status.sid  WHERE hr_medical_reimbursement_approvals.mid=? ORDER BY hr_medical_reimbursement_approvals.approval_leavel ASC`,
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
