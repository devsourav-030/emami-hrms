import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_vehicle_requirement.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.email,hr_employees.mobile,hr_employees.employee_Id as userEmployeeID,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_vehicle_requirement 
    LEFT JOIN hr_employees ON hr_vehicle_requirement.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_vehicle_requirement.status = hr_approval_status.sid
     WHERE hr_vehicle_requirement.vhrid=?`

    const [rows] = await db.query(sql, [id])

    const [employeeList] = await db.query(
      `SELECT emp_sap_id,prefix,firstname,lastname FROM hr_employees WHERE is_active='1'`
    )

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
  AND hr_module_approver_list.mid = 18 
ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id]
    )

    const sql2 = `SELECT vehicle_type_id, vehicle_type FROM hr_vehicle_type WHERE is_active='1' ORDER BY vehicle_type_id ASC`
    const [vehicleTypes] = await db.query(sql2)

    return NextResponse.json({
      success: true,
      reimbursementDetails: rows, // Return first row if exists
      approvalHistory: approvalDetails,
      vehicleTypes: vehicleTypes,
      employeeList: employeeList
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
