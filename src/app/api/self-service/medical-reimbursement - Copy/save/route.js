import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { approvalYear, totalBillAmount, medical, employe_id, module_id, userBusinessUnitId } = reqBody
    const db = await createConnection()

    /*  const [checkFinancialYear] = await db.query(
      `SELECT mid FROM  hr_medical_reimbursement WHERE employe_id = ? AND approva_year = ?`,
      [employe_id, approvalYear]
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].mid > 0) {
        return NextResponse.json({
          message: 'Medical Reimbursement already applied for this year ' + approvalYear,
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_medical_reimbursement
    const sql = `INSERT INTO hr_medical_reimbursement (total_bill_amount, employe_id, approva_year, status,createdby, modifiedby) 
                 VALUES (?, ?, ?, ?, ?,?)`

    const values = [totalBillAmount, employe_id, approvalYear, 1, employe_id, modifiedby]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert medical files (using for...of to handle async operations)
      if (medical && medical.length > 0) {
        for (const file of medical) {
          const fileInsertQuery = `INSERT INTO hr_medical_reimbursement_files (mid, file_name) VALUES (?, ?)`

          await db.query(fileInsertQuery, [lastMID, file])
        }
      }

      // Remove existing approvals for the employee
      await db.query(`DELETE FROM hr_medical_reimbursement_approvals WHERE mid = ? AND employee_id = ?`, [
        lastMID,
        employe_id
      ])

      // Get approver users
      const [Accesser] = await db.query(
        `SELECT employee_type, emp_sap_id,module_levels FROM hr_module_approval_access 
         WHERE business_unit_id = ? AND module_id = ? 
         ORDER BY module_levels ASC`,
        [userBusinessUnitId, module_id]
      )

      // Insert approvals if approvers exist
      if (Accesser.length > 0) {
        for (const row of Accesser) {
          const approverUser = row.emp_sap_id
          const employee_type = row.employee_type
          const module_levels = row.module_levels

          if (employee_type == '1') {
            const approvalSql = `INSERT INTO hr_medical_reimbursement_approvals (mid, employee_id, approval_leavel,approvar_user, is_approved) 
                                 VALUES (?, ?, ?, ?,?)`

            await db.query(approvalSql, [lastMID, employe_id, module_levels, approverUser, 1])
          }
        }
      }
    }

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
