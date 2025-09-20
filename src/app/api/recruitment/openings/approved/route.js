import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()

    // Insert into hr_job_openings
    const sql = `SELECT hr_module_approver_list.aid as approval_id,hr_module_approver_list.modified_at as approval_date,hr_module_approver_list.module_item_id,hr_job_openings.job_title,  hr_job_openings.business_unit,  hr_job_openings.category,  hr_job_openings.department,  hr_job_openings.section,  hr_job_openings.job_position,  hr_job_openings.hiringMode,  hr_job_openings.job_justification,  hr_job_openings.recommender,  hr_job_openings.reqExp,  hr_job_openings.reqAge,  hr_job_openings.reqQualification,  hr_job_openings.repace_of,  hr_job_openings.resign_date,  hr_job_openings.last_working_date,  hr_job_openings.job_description,  hr_job_openings.job_remarks,  hr_job_openings.vacancyno,  hr_job_openings.no_of_vacancy,  hr_job_openings.filled_positions,  hr_job_openings.status,  hr_job_openings.employee_id,  hr_job_openings.created_time as application_time,  hr_job_openings.modified_time,
 hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_employees.emp_sap_id,hr_employees.business_unit,hr_employees.section,
    hr_approval_status.status_name,hr_approval_status.icon_class 

FROM hr_module_approver_list 
 LEFT JOIN hr_employees ON hr_module_approver_list.employee_id = hr_employees.emp_sap_id
 LEFT JOIN hr_job_openings ON hr_module_approver_list.module_item_id = hr_job_openings.id
LEFT JOIN hr_approval_status ON hr_module_approver_list.is_approved = hr_approval_status.sid 
WHERE hr_module_approver_list.mid='25' AND hr_module_approver_list.is_approved > 1 AND hr_module_approver_list.approvar_user=? ORDER BY hr_module_approver_list.module_item_id DESC`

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
