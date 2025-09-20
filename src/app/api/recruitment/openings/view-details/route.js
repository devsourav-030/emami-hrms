import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody

    const db = await createConnection()

    const sql = `SELECT hr_job_openings.id, hr_job_openings.job_title, hr_job_openings.business_unit, hr_job_openings.category, hr_job_openings.department, hr_job_openings.section, hr_job_openings.job_position, hr_job_openings.hiringMode, hr_job_openings.job_justification, hr_job_openings.recommender, hr_job_openings.reqExp, hr_job_openings.reqAge, hr_job_openings.reqQualification, hr_job_openings.repace_of, 
     IF(hr_job_openings.resign_date = '0000-00-00', '', hr_job_openings.resign_date) AS resign_date,
      IF(hr_job_openings.last_working_date = '0000-00-00', '', hr_job_openings.last_working_date) AS resign_date,
      hr_job_openings.job_description, hr_job_openings.job_remarks, hr_job_openings.vacancyno, hr_job_openings.no_of_vacancy, hr_job_openings.filled_positions, hr_job_openings.status, hr_job_openings.employee_id, hr_job_openings.created_time, hr_job_openings.modified_time, hr_employees.prefix,hr_employees.firstname,hr_employees.lastname FROM hr_job_openings LEFT JOIN hr_employees ON hr_job_openings.employee_id = hr_employees.emp_sap_id WHERE hr_job_openings.id=?`

    const [rows] = await db.query(sql, [id])

    const [department] = await db.query(`SELECT id,deptname FROM hr_departments ORDER BY id`)
    const [branches] = await db.query(`SELECT bid,bunit_name FROM hr_business_unit ORDER BY bid`)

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
      AND hr_module_approver_list.mid = 25 
    ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id]
    )

    return NextResponse.json({
      success: true,
      applicationData: rows, // Return first row if exists
      department: department,
      branches: branches,
      approvalHistory: approvalDetails
    })
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
