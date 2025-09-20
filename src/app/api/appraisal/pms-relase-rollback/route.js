import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { business_unit, department, financial_year, actionFor } = reqBody.payload

    const db = await createConnection()

    const CurrentFY = financial_year

    const checkerQuery = `SELECT aprconid,apprisal_status FROM hr_appraisal_configarations WHERE financial_year='${CurrentFY}' AND apprisal_status!='5' `

    const [CheckerRow] = await db.query(checkerQuery)

    if (CheckerRow.length > 0) {
      const aprconid = CheckerRow[0].aprconid

      if (actionFor == 'release') {
        await db.query(
          `UPDATE hr_appraisal_configarations SET apprisal_status='5',is_current='0',apprisal_process_status='5' WHERE aprconid='${aprconid}'`
        )
        await db.query(
          `UPDATE hr_appraisal SET is_current='0', status='5',apprisar_open='N',reviewer_open='N' WHERE aprconid='${aprconid}'`
        )

        // insert ratings table
        const [EMPLOYEESLIST] = await db.query(`SELECT * FROM hr_appraisal WHERE aprconid = ? `, [aprconid])

        if (EMPLOYEESLIST.length > 0) {
          for (const row of EMPLOYEESLIST) {
            const approvalSql = `INSERT INTO hr_employee_appraisal_approver_rating(financial_year, emp_sap_id, fast_approver, secound_approver, rating) VALUES (?,?,?,?,?)`

            await db.query(approvalSql, [
              row.financial_year,
              row.employee_id,
              row.one_apprisal_approver,
              row.two_apprisal_approver,
              row.totalReviewerScore
            ])
          }
        }

        return NextResponse.json({
          message: `PMS for selected FY- ${CurrentFY} has been released`,
          success: true,
          status: 200
        })
      } else if (actionFor == 'rollback') {
        //get the employee
        let EMPSql = `SELECT emp_sap_id FROM hr_employees WHERE is_active='1'`

        if (business_unit > 0) {
          EMPSql += ` AND business_unit_id='${business_unit}' `
        }

        if (department > 0) {
          EMPSql += ` AND department_id='${department}' `
        }

        const [EMPLOYEESLIST] = await db.query(EMPSql)

        if (EMPLOYEESLIST.length > 0) {
          for (const row of EMPLOYEESLIST) {
            await db.query(
              `UPDATE hr_appraisal SET status='4',apprisar_open='Y',reviewer_open='Y' WHERE employee_id='${row.emp_sap_id}' AND financial_year='${CurrentFY}' AND  is_current='1' AND aprconid='${aprconid}'`
            )
          }
        }

        return NextResponse.json({
          message: `PMS for selected FY ${CurrentFY} has been Roll-backed successfully`,
          success: true,
          status: 200
        })
      }
    } else {
      return NextResponse.json({
        message: `PMS for selected FY ${CurrentFY} already released`,
        success: false,
        status: 400
      })
    }

    // Fetch ratings for the last 3 years
  } catch (error) {
    console.error('Error while processing appraisal data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message,
      status: 400
    })
  }
}
