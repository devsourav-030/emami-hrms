import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      inplaceof,
      resignationdate,
      lastWorkingDay,
      position,
      vacantForm,
      department,
      section,
      category,
      recruitmentType,
      justification,
      hiringMode,
      recommender,
      reqExp,
      reqAge,
      reqQualification,
      vacancyno,
      remarks,
      jobDescription,
      no_of_vacancy,
      employee_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    const sql = `INSERT INTO hr_job_openings (job_title, business_unit, category, department, section, job_position, hiringMode,job_justification, recommender, reqExp, reqAge, reqQualification, repace_of,resign_date, last_working_date, job_description, job_remarks, vacancyno, no_of_vacancy,filled_positions, status, employee_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
      position,
      vacantForm,
      category,
      department,
      section,
      recruitmentType,
      hiringMode,
      justification,
      recommender,
      reqExp,
      reqAge,
      reqQualification,
      inplaceof,
      resignationdate,
      lastWorkingDay,
      jobDescription,
      remarks,
      vacancyno,
      no_of_vacancy,
      0,
      1,
      employee_id
    ]

    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Get approver users
      const [Accesser] = await db.query(
        `SELECT employee_type, emp_sap_id,module_levels,sparsh_cat_id FROM hr_module_approval_access 
             WHERE business_unit_id = ? AND module_id = ? 
             ORDER BY module_levels ASC`,
        [userBusinessUnitId, module_id]
      )

      // Insert approvals if approvers exist
      if (Accesser.length > 0) {
        let isFirst = 0

        for (const row of Accesser) {
          const approverUser = row.emp_sap_id
          const employee_type = row.employee_type
          const module_levels = row.module_levels

          if (module_levels > 1) {
            isFirst = 0
          } else {
            isFirst = 1
          }

          if (employee_type == '1' || employee_type == '4' || employee_type == '6') {
            const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                                     VALUES (?, ?, ?, ?,?,?,?)`

            await db.query(approvalSql, [
              module_id,
              userBusinessUnitId,
              lastMID,
              employee_id,
              module_levels,
              approverUser,
              isFirst
            ])
          } else if (employee_type == '2') {
            const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                                     VALUES (?, ?, ?, ?,?,?,?)`

            await db.query(approvalSql, [
              module_id,
              userBusinessUnitId,
              lastMID,
              employee_id,
              module_levels,
              userDepartmentHead,
              isFirst
            ])
          } else if (employee_type == '3') {
            const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                                     VALUES (?, ?, ?, ?,?,?,?)`

            await db.query(approvalSql, [
              module_id,
              userBusinessUnitId,
              lastMID,
              employee_id,
              module_levels,
              userFunctionHead,
              isFirst
            ])
          }
        }
      }
    }

    const response = NextResponse.json({
      message: 'Save successful',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}
