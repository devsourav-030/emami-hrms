import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate, branchId } = reqBody



  try {
    const db = await createConnection()

    // Step 1: Set session variable for long queries
    await db.query("SET SESSION group_concat_max_len = 100000;")

    // Step 2: Generate the dynamic pivot columns
    const [pivotColumns] = await db.query(`
      SELECT GROUP_CONCAT(
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, ' THEN is_approved END) AS level_', approval_leavel, '_is_approved, ',
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, ' THEN approvar_user END) AS level_', approval_leavel, '_approver, ',
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, ' THEN approval END) AS level_', approval_leavel, '_approval, ',
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, ' THEN user_comment END) AS level_', approval_leavel, '_comment, ',
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, ' THEN DATE_FORMAT(modified_at, "%d-%m-%Y %H:%i") END) AS level_', approval_leavel, '_modified_time, ',
        'MAX(CASE WHEN approval_leavel = ', approval_leavel, 
        ' THEN (SELECT CONCAT(prefix, " ", firstname, " ", lastname) FROM hr_employees WHERE emp_sap_id = approvar_user) END) 
        AS level_', approval_leavel, '_approver_name'
        ORDER BY approval_leavel ASC
        SEPARATOR ', '
      ) AS dynamic_sql
      FROM (SELECT DISTINCT approval_leavel FROM hr_module_approver_list WHERE mid = 15) AS levels
    `)

    if (!pivotColumns || !pivotColumns[0] || !pivotColumns[0].dynamic_sql) {
      return NextResponse.json({ error: 'No approval levels found' })
    }

    const dynamicPivotSQL = pivotColumns[0].dynamic_sql

    await db.query(`DROP TEMPORARY TABLE IF EXISTS temp_pivot`)
    // Step 3: Construct the final SQL with parameterized queries
    const sql = `
      CREATE TEMPORARY TABLE temp_pivot AS 
      SELECT module_item_id, ${dynamicPivotSQL} 
      FROM hr_module_approver_list 
      WHERE mid = 15 
      GROUP BY module_item_id;
    `
    await db.query(sql)

    // Step 4: Query the final data
    const [rows] = await db.query(
      `SELECT 
          hr_medical_reimbursement.total_bill_amount,
          hr_medical_reimbursement.employee_id,
          hr_medical_reimbursement.approva_year,
          hr_medical_reimbursement.patient_relation_id,
          hr_medical_reimbursement.createdby,
          DATE_FORMAT(hr_medical_reimbursement.created_time, "%d-%m-%Y %H:%i") AS created_time,
          hr_medical_reimbursement.status,
          hr_employees.department,
          hr_employees.job_title,
          hr_approval_status.status_name,
          CASE 
              WHEN hr_medical_reimbursement.patient_relation_id = 0 THEN 'Self' 
              ELSE hr_family.name 
          END AS relation_name,
          CASE 
              WHEN hr_medical_reimbursement.patient_relation_id = 0 THEN '' 
              ELSE hr_family_member.family_name 
          END AS family_name,
          CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname) AS full_name,
          temp_pivot.*
      FROM hr_medical_reimbursement 
      LEFT JOIN hr_employees 
          ON hr_medical_reimbursement.employee_id = hr_employees.emp_sap_id
      LEFT JOIN hr_family_member 
          ON hr_medical_reimbursement.patient_relation_id = hr_family_member.fid
      LEFT JOIN hr_family 
          ON hr_family_member.family_id = hr_family.id
      LEFT JOIN hr_approval_status 
          ON hr_medical_reimbursement.status = hr_approval_status.sid
      LEFT JOIN temp_pivot 
          ON hr_medical_reimbursement.mid = temp_pivot.module_item_id
      WHERE hr_employees.business_unit_id = ? 
      AND DATE(hr_medical_reimbursement.created_time) BETWEEN ? AND ? 
      ORDER BY hr_medical_reimbursement.mid DESC`,
      [branchId, fromDate, toDate]
    )

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message })
  }
}
