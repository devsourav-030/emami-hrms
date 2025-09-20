import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      financial_year,
      apprisal_mode,
      period,
      apprisal_start,
      apprisal_end,
      one_approver_type,
      two_approver_type,
      apprisal_status,
      rattings,
      employee_id
    } = reqBody

    const db = await createConnection()

    const [checkFinancialYear] = await db.query(
      `SELECT aprconid FROM  hr_appraisal_configarations WHERE financial_year = ? AND apprisal_mode = ? AND period =?`,
      [financial_year, apprisal_mode, period]
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].aprconid > 0) {
        return NextResponse.json({
          message: "Duplicate Entry cant't be done! Entry Already Done.",
          success: false,
          status: 400
        })
      }
    }

    await db.query(`UPDATE hr_appraisal_configarations SET is_current=0`)

    // Insert into hr_medical_reimbursement
    const sql = `INSERT INTO hr_appraisal_configarations (financial_year, apprisal_mode, period, apprisal_start, apprisal_end, one_approver_type, two_approver_type, apprisal_status,is_current,employee_id) 
                 VALUES (?, ?, ?, ?, ?,?,?,?,?,?)`

    const values = [
      financial_year,
      apprisal_mode,
      period,
      apprisal_start,
      apprisal_end,
      one_approver_type,
      two_approver_type,
      apprisal_status,
      1,
      employee_id
    ]

    const [userRow] = await db.query(sql, values)

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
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
