import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userId, userBusinessUnitId } = reqBody
    const db = await createConnection()
    const [current] = await db.query(`SELECT financial_year FROM hr_appraisal WHERE is_current=1`)

    //if(current.length>0){
    const CurrentFY = current[0].financial_year

    const [startYearStr, endYearStr] = CurrentFY.split('-')
    const startYear = parseInt(startYearStr, 10)
    const endYear = parseInt(endYearStr, 10)
    const oneBackFY = `${startYear - 1}-${(endYear - 1).toString()}` // '2023-24'
    const twoBackFY = `${startYear - 2}-${(endYear - 2).toString()}` // '2022-23'
    const threeBackFY = `${startYear - 3}-${(endYear - 3).toString()}` // '2021-22'

    // Get all employees where the user is an approver
    const employeeQuery = `SELECT 
  hr_appraisal.financial_year, 
  hr_appraisal.totalAppraiserScore, 
  hr_employees.emp_sap_id, 
  hr_employees.employee_Id, 
  CONCAT(
    hr_employees.prefix, ' ', hr_employees.firstname, 
    ' ', hr_employees.lastname
  ) AS employee_name, 
  FLOOR(TIMESTAMPDIFF(YEAR, hr_employees.date_of_birth, CURDATE())) AS "AGE",
  FLOOR(TIMESTAMPDIFF(YEAR, hr_employees.joining_date, CURDATE())) AS "TOTAL EXPR.",
  hr_employees.qualification, 
  hr_employees.job_title, 
  hr_employees.grade, 
  hr_employees.joining_date, 
  hr_employees.date_of_birth, 
  hr_employees.payroll_area, 
  hr_employees.employee_grpoup, 
  hr_function_list.funname, 
  hr_departments.deptname, 
  hr_departments.deptname as section, 
  hr_appraisal_section_d.salaryCorrection, 
  hr_appraisal_section_d.upgradation, 
  hr_appraisal_section_d.preference 
FROM 
  hr_appraisal 
  LEFT JOIN hr_employees ON hr_appraisal.employee_id = hr_employees.emp_sap_id 
  LEFT JOIN hr_function_list ON hr_employees.function_id = hr_function_list.id 
  LEFT JOIN hr_departments ON hr_employees.department_id = hr_departments.id 
  LEFT JOIN hr_appraisal_section_d ON hr_appraisal.apid = hr_appraisal_section_d.apid 
WHERE 
  hr_appraisal.one_apprisal_approver = 90001050 
  AND hr_appraisal.is_current = 1

    `

    const [rows] = await db.query(employeeQuery, [userId, userBusinessUnitId])

    return NextResponse.json({
      success: true,
      ReportData: rows
    })
  } catch (error) {
    console.error('Error while processing appraisal data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
