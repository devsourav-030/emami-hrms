import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_appraisal WHERE apid=?`

    const [rows] = await db.query(sql, [id])

    const configID = rows[0].aprconid
    const employee_id = rows[0].employee_id

    const [apprisalConfig] = await db.query('SELECT * FROM hr_appraisal_configarations WHERE aprconid=?', [configID])

    const [employeeDetails] = await db.query(
      `SELECT 
    emp.*, 
    COALESCE(lh.function_head_sap_id, 0) AS function_head, 
    COALESCE(lh.department_head_sap_id, 0) AS department_head, 
    COALESCE(lh.section_head_sap_id, 0) AS section_head, 
    CONCAT(fh.prefix, ' ', fh.firstname, ' ', fh.lastname) AS function_head_name, 
    CONCAT(dh.prefix, ' ', dh.firstname, ' ', dh.lastname) AS department_head_name, 
    CASE 
        WHEN COALESCE(lh.section_head_sap_id, 0) > 0 
        THEN CONCAT(sh.prefix, ' ', sh.firstname, ' ', sh.lastname) 
        ELSE '' 
    END AS section_head_name,
    CONCAT(oa.prefix, ' ', oa.firstname, ' ', oa.lastname) AS one_apprisal_approver_name,
    CONCAT(ta.prefix, ' ', ta.firstname, ' ', ta.lastname) AS two_apprisal_approver_name
FROM 
    hr_employees emp
LEFT JOIN 
    hr_business_unit bu ON emp.business_unit_id = bu.bid
LEFT JOIN 
    hr_locationwise_fuc_dept_sec_head lh 
    ON emp.business_unit_id = lh.business_unit_id 
    AND emp.function_id = lh.function_id 
    AND emp.department_id = lh.department_id 
    AND emp.section_id = lh.section_id
LEFT JOIN 
    hr_employees fh ON lh.function_head_sap_id = fh.emp_sap_id
LEFT JOIN 
    hr_employees dh ON lh.department_head_sap_id = dh.emp_sap_id
LEFT JOIN 
    hr_employees sh ON lh.section_head_sap_id = sh.emp_sap_id
LEFT JOIN 
    hr_employees oa ON emp.one_apprisal_approver = oa.emp_sap_id
LEFT JOIN 
    hr_employees ta ON emp.two_apprisal_approver = ta.emp_sap_id
WHERE 
    emp.is_active > 0 
    AND emp.emp_sap_id = ?`,
      [employee_id]
    )

    const [rattings] = await db.query('SELECT * FROM hr_appraisal_ratings ORDER BY rating_id DESC')
    const [sectionA] = await db.query(`SELECT * FROM hr_appraisal_section_a WHERE apid=? order BY secaid`, [id])
    const [sectionBOne] = await db.query(`SELECT * FROM hr_appraisal_section_b_one WHERE apid=? order By boneid`, [id])
    const [sectionBTImp] = await db.query(`SELECT * FROM hr_appraisal_section_b_two_improvements WHERE apid=?`, [id])
    const [sectionBTStr] = await db.query(`SELECT * FROM hr_appraisal_section_b_two_strengths WHERE apid=?`, [id])
    const [sectionC] = await db.query(`SELECT * FROM hr_appraisal_section_c WHERE apid=? order By secid`, [id])
    const [sectionD] = await db.query(`SELECT * FROM hr_appraisal_section_d WHERE apid=?`, [id])

    const [approvalDetails] = await db.query(
      `SELECT 
    hr_appraisal_approver_list.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.job_title,
    hr_appraisal_status.status_name,
    hr_appraisal_status.icon_class
FROM hr_appraisal_approver_list 
LEFT JOIN hr_employees 
    ON hr_appraisal_approver_list.approvar_user = hr_employees.emp_sap_id
LEFT JOIN hr_appraisal_status 
    ON hr_appraisal_approver_list.is_approved = hr_appraisal_status.sid  
WHERE hr_appraisal_approver_list.apprisal_id = ? 
ORDER BY hr_appraisal_approver_list.approval_leavel ASC`,
      [id]
    )

    const CurrentFY = apprisalConfig[0].financial_year
    const [startYearStr, endYearStr] = CurrentFY.split('-')
    const startYear = parseInt(startYearStr, 10)
    const endYear = parseInt(endYearStr, 10)
    const oneBackFY = `${startYear - 1}-${(endYear - 1).toString()}` // '2023-24'
    const twoBackFY = `${startYear - 2}-${(endYear - 2).toString()}` // '2022-23'
    const threeBackFY = `${startYear - 3}-${(endYear - 3).toString()}` // '2021-22'
    const nextFY = `${startYear + 1}-${(endYear + 1).toString()}` // '2024-25'

    const [lastYearPerfomance] = await db.query(
      `SELECT * FROM hr_employee_appraisal_approver_rating WHERE emp_sap_id = ${employee_id} AND financial_year IN ( '${oneBackFY}','${twoBackFY}','${threeBackFY}' )`
    )

    return NextResponse.json({
      success: true,
      itemDetails: rows, // Return first row if exists
      apprisalConfig: apprisalConfig,
      employeeDetails: employeeDetails,
      rattings: rattings,
      sectionA: sectionA,
      sectionBOne: sectionBOne,
      sectionBTImp: sectionBTImp,
      sectionBTStr: sectionBTStr,
      sectionC: sectionC,
      sectionD: sectionD,
      approvalHistory: approvalDetails,
      lastYearPerfomance: lastYearPerfomance,
      oneBackFY: oneBackFY,
      twoBackFY: twoBackFY,
      threeBackFY: threeBackFY,
      nextFY: nextFY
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
